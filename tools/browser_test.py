"""Disposable profiles and a real browser cache. No production writes or network fixtures."""
import base64
import json
import os
import threading
import unittest
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
from browser_wait import wait_for_state, wait_until_true

ROOT = Path(__file__).resolve().parents[1] / 'study-hub'


class Server(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def translate_path(self, path):
        relative = urlsplit(path).path.removeprefix('/project-001/study-hub/')
        target = (ROOT / relative).resolve()
        return str(target if target.is_relative_to(ROOT) else ROOT / 'missing')

    def do_GET(self):
        path = urlsplit(self.path).path
        self.server.requests.append(self.path)
        fault = self.server.failures.pop(path, None)
        if not fault:
            return super().do_GET()
        if fault == 'drop':
            self.send_error(503)
            return
        body = Path(self.translate_path(path)).read_bytes()
        if fault == 'stale':
            body = body.replace(b'kiteporch-', b'previous-')
        elif fault == 'corrupt':
            body += b' changed'
        self.send_response(200)
        self.send_header('Content-Type', self.guess_type(path))
        self.send_header('Cache-Control', 'public, max-age=600')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)


class StudyHub(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = ThreadingHTTPServer(('127.0.0.1', 0), Server)
        cls.url = f'http://127.0.0.1:{cls.server.server_port}/project-001/study-hub/'
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.pw = sync_playwright().start()
        cls.browser = cls.pw.chromium.launch(executable_path=os.environ.get('CHROME_BIN'))

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.pw.stop()
        cls.server.shutdown()
        cls.server.server_close()

    def setUp(self):
        self.server.failures = {}
        self.server.requests = []
        # Bypass offline storage here so network faults always reach the loader.
        # site_test.py runs the staged site with real service workers.
        self.ctx = self.browser.new_context(service_workers='block', viewport={'width':390,'height':844}, reduced_motion='reduce')
        self.addCleanup(self.ctx.close)
        self.ctx.set_default_timeout(4500)
        self.errors = []
        self.ctx.on('page', lambda p: p.on('pageerror', lambda e: self.errors.append(str(e))))
        self.p = self.ctx.new_page()

    def tearDown(self):
        self.assertEqual(self.errors, [])

    def ready(self, p=None):
        (p or self.p).wait_for_selector('#reader[aria-busy=false]')

    def menu(self):
        p = self.p
        if not p.locator('#sidebar.is-open').count():
            p.locator('#menu-toggle').press('Enter')
        if not p.locator('.menu-utilities[open]').count():
            p.click('.menu-utilities summary')

    def submit(self, data, accept=True):
        p = self.p
        self.menu()
        p.click('#import-btn')
        text = data if isinstance(data,str) else base64.b64encode(json.dumps(data).encode()).decode()
        p.fill('#import-text',text)
        p.click('#import-confirm')
        if accept and p.is_visible('#import-preview'):
            p.click('#import-confirm')
        if accept:
            p.wait_for_selector('#import-modal',state='hidden')

    def test_explicit_reset_removes_checkpoint_only_after_confirmation(self):
        p=self.p
        p.goto(self.url+'#topic=math-functions')
        p.wait_for_selector('.topic-heading')
        wait_for_state(p, '!!localStorage.p001_checkpoint_v1')
        before=p.evaluate('localStorage.p001_checkpoint_v1')
        p.evaluate("location.hash='view=trust'")
        p.once('dialog',lambda d:d.dismiss())
        p.click('[data-clear-local]')
        self.assertEqual(p.evaluate('localStorage.p001_checkpoint_v1'),before)
        p.once('dialog',lambda d:d.accept())
        p.click('[data-clear-local]')
        p.wait_for_selector('.minimal-landing')
        p.reload()
        self.ready()
        self.assertEqual(p.evaluate('[localStorage.p001_progress,localStorage.p001_bookmarks,localStorage.p001_checkpoint_v1]'),[None]*3)
        self.assertTrue(p.is_hidden('#save-warning'))

    def test_checkpoint_quota_failure_preserves_prior_record(self):
        p=self.p
        p.goto(self.url+'#topic=math-functions')
        p.wait_for_selector('.topic-heading')
        wait_for_state(p, '!!localStorage.p001_checkpoint_v1')
        read='[localStorage.p001_progress,localStorage.p001_bookmarks,localStorage.p001_checkpoint_v1]'
        before=p.evaluate(read)
        p.evaluate("""()=>{
          const save=Storage.prototype.setItem;
          Storage.prototype.setItem=function(key,value){
            if(key==='p001_checkpoint_v1')throw new DOMException('Full','QuotaExceededError');
            save.call(this,key,value);
          };
        }""")
        p.locator('#reader .bookmark-toggle:visible').first.click()
        p.wait_for_selector('#save-warning:not(.hidden)')
        self.assertEqual(p.evaluate(read),before)
        self.assertIn('Export this tab',p.inner_text('#save-warning'))

    def test_denied_storage_keeps_reading_and_export(self):
        p=self.p
        p.add_init_script("""Object.defineProperty(window,'localStorage',{
          get(){throw new DOMException('Denied','SecurityError')}
        })""")
        p.goto(self.url+'#topic=math-functions')
        p.wait_for_selector('.topic-heading')
        p.wait_for_selector('#save-warning:not(.hidden)')
        self.assertIn('Export this tab',p.inner_text('#save-warning'))

    def test_legacy_tab_cannot_erase_protected_session(self):
        p = self.p
        p.goto(self.url)
        self.ready()
        self.submit({'lastTopic':'math-functions','bestQuiz':{'math-functions':96},
                     'bookmarks':{'topics':['math-functions']}})
        p.close()
        # An already open pre-upgrade tab writes its stale full snapshot.
        old = self.ctx.new_page()
        old.goto(self.url+'topics.json')
        old.evaluate("""()=>{
            localStorage.p001_progress=JSON.stringify({
              lastTopic:'math-quadratics',bestQuiz:{'math-quadratics':71}});
            localStorage.p001_bookmarks=JSON.stringify({topics:['math-quadratics']});
        }""")
        self.p = p = self.ctx.new_page()
        p.goto(self.url)
        self.ready()
        p.wait_for_selector('#save-warning [data-keep="protected"]')
        self.assertIn('96%',p.text_content('#save-warning'))
        self.assertIn('71%',p.text_content('#save-warning'))
        p.once('dialog',lambda dialog: dialog.accept())
        # Resolving a protected snapshot intentionally reloads after the
        # storage transaction. Do not poll JavaScript in the outgoing page.
        with p.expect_navigation(wait_until='domcontentloaded'):
            p.click('[data-keep="protected"]')
        self.ready()
        wait_for_state(p, "JSON.parse(localStorage.p001_progress).bestQuiz['math-functions']===96")
        p.reload()
        self.ready()
        self.assertEqual(p.evaluate('JSON.parse(localStorage.p001_bookmarks).topics'),['math-functions'])
        self.assertEqual(p.evaluate("""Object.keys(localStorage)
            .filter(k=>k.startsWith('p001_recovery_'))
            .map(k=>JSON.parse(localStorage[k]).bestQuiz['math-quadratics'])"""),[71])

    def test_corrupt_safety_copy_keeps_all_bytes(self):
        p = self.p
        p.goto(self.url)
        self.ready()
        self.submit({'lastTopic':'math-functions','bestQuiz':{'math-functions':81}})
        p.evaluate("localStorage.p001_checkpoint_v1='broken'")
        before=p.evaluate('[localStorage.p001_progress,localStorage.p001_bookmarks,localStorage.p001_checkpoint_v1]')
        p.goto(self.url+'?reopen=1#topic=math-quadratics')
        p.wait_for_selector('#save-warning')
        self.assertEqual(p.evaluate('[localStorage.p001_progress,localStorage.p001_bookmarks,localStorage.p001_checkpoint_v1]'),before)

    def test_old_tab_does_not_erase_import(self):
        p,other = self.p,self.ctx.new_page()
        for tab in [p,other]:
            tab.goto(self.url)
            self.ready(tab)
        self.submit({'lastTopic':'math-functions','bestQuiz':{'math-functions':91}})
        other.goto(self.url+'#topic=math-quadratics')
        other.wait_for_selector('.topic-heading')
        wait_for_state(other, "JSON.parse(localStorage.p001_progress).lastTopic==='math-quadratics'")
        self.assertEqual(other.evaluate('JSON.parse(localStorage.p001_progress).bestQuiz'),{'math-functions':91})

    def test_import_cancel_and_invalid_code(self):
        p = self.p
        p.goto(self.url+'#topic=math-functions')
        wait_for_state(p, "!!localStorage.p001_progress")
        before = p.evaluate('localStorage.p001_progress')
        self.submit({'lastTopic':None}, False)
        self.assertTrue(p.is_visible('#import-preview'))
        p.click('#import-cancel')
        self.submit('not-a-code!',False)
        self.assertTrue(p.is_visible('#import-error'))
        self.assertEqual(p.evaluate('localStorage.p001_progress'),before)

    def test_unreadable_or_future_record(self):
        p = self.p
        for raw in ['{"bestQuiz":', '{"bestQuiz":{},"schemaVersion":8,"extra":42}']:
            p.goto(self.url)
            self.ready()
            p.evaluate("s=>localStorage.p001_progress=s",raw)
            p.goto(self.url+'?case='+str(len(raw))+'#topic=math-functions')
            p.wait_for_selector('.topic-heading')
            p.wait_for_timeout(350)
            self.assertEqual(p.evaluate('localStorage.p001_progress'),raw)
            self.assertTrue(p.is_visible('#save-warning'))

    def test_pack_alias_and_scores(self):
        self.check_pack_alias('HALLWENG')

    def test_kiteporch_pack_alias_and_scores(self):
        self.check_pack_alias('KitePorch')

    def check_pack_alias(self, brand):
        p = self.p
        p.goto(self.url)
        self.ready()
        self.menu()
        p.click('#open-pack')
        p.fill('#pack-code',json.dumps({'brand':brand,'version':1,
            'topics':[{'id':'phys-energy'}],'bestQuiz':{'phys-energy':99}}))
        p.click('#pack-submit')
        self.assertTrue(p.url.endswith('#pack=group-physics-work-energy-power'))
        p.reload()
        p.wait_for_selector('#reader [data-topic="physics-work-energy-power"]')
        self.assertIsNone(p.evaluate("localStorage.getItem('p001_progress')"))

    def test_simultaneous_writes_keep_both_sessions(self):
        self.check_competing_tabs(stale=False)

    def test_competing_tab_with_delayed_storage_updates(self):
        self.check_competing_tabs(stale=True)

    def check_competing_tabs(self, stale):
        p,other=self.p,self.ctx.new_page()
        for tab in (p,other):
            tab.goto(self.url)
            self.ready(tab)
        if stale:
            # Model a second renderer that still sees the initial empty records
            # until it writes each key. Never hide the underlying stored result.
            other.evaluate("""() => {
              const proto = Storage.prototype, get = proto.getItem, set = proto.setItem;
              const stale = new Set(['p001_progress', 'p001_bookmarks', 'p001_checkpoint_v1']);
              proto.getItem = function(k) {
                return this === localStorage && stale.has(k) ? null : get.call(this, k);
              };
              proto.setItem = function(k, v) {
                if (this === localStorage) stale.delete(k);
                return set.call(this, k, v);
              };
            }""")
        p.evaluate("""() => {navigator.locks.request('hallweng-progress', () =>
          new Promise(resolve=>window.releaseLock=resolve))}""")
        wait_for_state(p, "typeof window.releaseLock==='function'")
        for tab,name in [(p,'math-functions'),(other,'math-quadratics')]:
            tab.goto(self.url+'#topic='+name)
            tab.wait_for_selector('.topic-heading')
        # A heading can paint before both writes are queued. Check the actual
        # lock queue before releasing it and require recovery in both tabs.
        wait_until_true(p, """async()=> (await navigator.locks.query()).pending
            .filter(entry=>entry.name==='hallweng-progress').length===2""")
        p.evaluate("releaseLock()")
        if stale:
            # Drain the queue before looking at the first tab's real records.
            p.evaluate("() => navigator.locks.request('hallweng-progress', () => true)")
            self.assertEqual(p.evaluate("JSON.parse(localStorage.p001_progress).lastTopic"), 'math-functions')
        other.wait_for_selector('#save-warning')
        p.wait_for_selector('#save-warning')
        wait_for_state(p, "Object.keys(localStorage).some(k=>k.startsWith('p001_recovery_'))")
        saved=p.evaluate("""Object.keys(localStorage).filter(k=>k==='p001_progress' ||
          k.startsWith('p001_recovery_')).map(k=>JSON.parse(localStorage[k]).lastTopic)""")
        self.assertCountEqual(saved,['math-functions','math-quadratics'])

    def test_quiz_and_bookmark_conflict_survives_reopening(self):
        p,other=self.p,self.ctx.new_page()
        for tab in (p,other):
            tab.goto(self.url+'#topic=math-functions')
            tab.wait_for_selector('.topic-heading')
            wait_for_state(tab, "!!localStorage.p001_checkpoint_v1")
        p.click('#jump-quiz')
        other.locator('#reader .bookmark-toggle:visible').first.click()
        wait_for_state(other, "JSON.parse(localStorage.p001_bookmarks).topics.includes('math-functions')")
        for letter in 'BCADBACDCA':
            if p.is_visible('#next-assessment-batch'):
                p.click('#next-assessment-batch')
            p.locator('.assessment-card:not([data-done])').first.locator('.quiz-choice').nth('ABCD'.index(letter)).click()
        wait_for_state(p, """Object.keys(localStorage).some(k=>k.startsWith('p001_recovery_') &&
           JSON.parse(localStorage[k]).bestQuiz['math-functions']===100)""")
        p.close()
        other.close()
        reopened=self.ctx.new_page()
        reopened.goto(self.url)
        self.ready(reopened)
        reopened.wait_for_selector('#save-warning')
        self.assertIn('math-functions',reopened.evaluate('JSON.parse(localStorage.p001_bookmarks).topics'))
        self.assertEqual(reopened.evaluate("""Object.keys(localStorage).filter(k=>k.startsWith('p001_recovery_'))
            .map(k=>JSON.parse(localStorage[k]).levels['math-functions'].quiz_easy.unlocked)"""),[2])

    def test_future_import_keeps_prior_undo_and_progress(self):
        p=self.p
        p.goto(self.url)
        self.ready()
        self.submit({'lastTopic':'math-functions','bestQuiz':{'math-functions':89}})
        read="JSON.stringify(Object.entries(localStorage).sort())"
        before=p.evaluate(read)
        self.submit({'schemaVersion':100,'lastTopic':None,'bestQuiz':{}},False)
        self.assertIn('different progress format',p.inner_text('#import-error'))
        self.assertTrue(p.is_hidden('#import-preview'))
        self.assertEqual(p.evaluate(read),before)

    def test_restore_and_invalidated_preview(self):
        p,other=self.p,self.ctx.new_page()
        for tab in (p,other):
            tab.goto(self.url)
            self.ready(tab)
        old={'lastTopic':'math-functions','bestQuiz':{'math-functions':82}}
        self.submit(old)
        self.submit({'lastTopic':None},False)
        other.goto(self.url+'#topic=math-quadratics')
        wait_for_state(other, "JSON.parse(localStorage.p001_progress).lastTopic==='math-quadratics'")
        p.click('#import-confirm')
        p.wait_for_selector('#import-error')
        p.click('#import-cancel')
        self.assertEqual(p.evaluate('JSON.parse(localStorage.p001_progress).bestQuiz'),old['bestQuiz'])
        self.submit({'lastTopic':'phys-energy','bestQuiz':{'phys-energy':97}})
        self.assertEqual(p.evaluate('JSON.parse(localStorage.p001_progress).bestQuiz'),{'physics-work-energy-power':97})
        p.once('dialog',lambda dialog:dialog.accept())
        self.menu()
        p.click('#undo-import')
        wait_for_state(p, "JSON.parse(localStorage.p001_progress).bestQuiz['math-functions']===82")

    def test_retry_preserves_first_attempt_and_due_review(self):
        p=self.p
        p.goto(self.url+'#topic=general-math')
        p.click('#jump-quiz')
        first=p.locator('.assessment-card').first
        first.locator('.quiz-choice').first.click()
        row="JSON.parse(localStorage.p001_progress).mastery.items['general-math']?.['quote-mc-1']"
        wait_for_state(p, "!!"+row)
        original=p.evaluate(row)
        self.assertEqual((original['attempts'],original['correct']),(1,0))
        first.locator('.retry-now').click()
        first.locator('.quiz-choice').nth(3).click()
        self.assertIn("Correct on retry",first.locator('.retry-note').inner_text())
        self.assertEqual(p.evaluate(row),original)
        p.keyboard.press('Escape')
        p.keyboard.press('Escape')  # Back to the Hub without leaving this standalone fixture.
        p.wait_for_selector('.minimal-landing')
        p.reload()
        self.ready()
        self.assertTrue(p.is_visible('[data-resume]'))
        p.click('[data-due]')
        first.locator('.quiz-choice').nth(3).click()
        wait_for_state(p, row+"?.attempts===2")
        self.assertEqual(p.evaluate(row)['correct'],1)
        self.assertIsNone(p.evaluate("JSON.parse(localStorage.p001_progress).bestQuiz['general-math']"))
        self.assertLessEqual(p.evaluate("JSON.parse(localStorage.p001_progress).levels?.['general-math']?.quiz_easy?.unlocked||1"),1)

    def test_print_quote_rounds_restore_separate_levels(self):
        # Independent values and choice order are checked in starters.test.cjs.
        rounds = {
            'easy':list('DABCCBADBA'),
            'medium':list('CBADDBACACBDDCABBDAC') + [15,24,3,16,15],
            'hard':[25,9,36,33,30,25,3,10,61,6,36,8,8,27,26,24,90,30,108,108,
                    -8,16,3,24,19,5,25,14,38,5],
        }
        self.check_first_rounds('general-math', rounds)

    def test_graph_rounds_restore_separate_levels(self):
        self.check_first_rounds('math-functions', {
            'medium':list('BDACCADBBADCACBDDBCA')+[-2,11,24,10,7],
            'hard':[31,1,8,51,-1,-5,20,5,5,-5,-11,7,6,-4,17,8,5,10,-7,-4,
                    8,18,-7,17,5,6,2,101,15,-3],
        })

    def check_first_rounds(self, topic, rounds):
        p=self.p
        p.set_viewport_size({'width':320,'height':740})
        p.goto(self.url+'#topic='+topic)
        for level,answers in rounds.items():
            p.click('#jump-quiz')
            if level!='easy':
                p.click('.quiz-settings summary')
                p.click('[data-level='+level+']')
            for answer in answers:
                if p.is_visible('#next-assessment-batch'):
                    p.click('#next-assessment-batch')
                card=p.locator('.assessment-card:not([data-done])').first
                if isinstance(answer,str):
                    card.locator('.quiz-choice').nth('ABCD'.index(answer)).click()
                else:
                    self.assertNotIn('symbols and units',card.inner_text())
                    if topic=='math-functions' and answer==31:
                        box=card.locator('input')
                        box.fill('31 pages')
                        box.press('Enter')
                        self.assertTrue(box.is_enabled())
                        self.assertTrue(box.evaluate("e=>!e.validity.valid"))
                        self.assertFalse(card.locator('.retry-now').count())
                    card.locator('input').fill(str(answer).replace('-', '−'))
                    card.locator('input').press('Enter')
            wait_for_state(p, """params=>JSON.parse(localStorage.p001_progress).levels?.[params.topic]
                ?.['quiz_'+params.level]?.unlocked===2""",arg=dict(topic=topic, level=level))
            self.assertLessEqual(p.evaluate("document.documentElement.scrollWidth"),320)
            p.keyboard.press('Escape')
        p.reload()
        p.wait_for_selector('.topic-heading')
        records=p.evaluate("topic=>JSON.parse(localStorage.p001_progress).levels[topic]",topic)
        for level in rounds:
            self.assertEqual(records['quiz_'+level]['unlocked'],2)

    def test_quiz_and_round_trip(self):
        p=self.p
        self.ctx.grant_permissions(['clipboard-read','clipboard-write'])
        p.goto(self.url+'#topic=math-functions')
        p.click('#jump-quiz')
        for letter in 'BCADBACDCA':
            if p.is_visible('#next-assessment-batch'):
                p.click('#next-assessment-batch')
            p.locator('.assessment-card:not([data-done])').first.locator('.quiz-choice').nth('ABCD'.index(letter)).click()
        wait_for_state(p, "JSON.parse(localStorage.p001_progress).bestQuiz['math-functions']===100")
        p.reload()
        p.wait_for_selector('.topic-heading')
        self.menu()
        p.click('#export-btn')
        wait_until_true(p, "async()=>!!(await navigator.clipboard.readText())")
        raw=p.evaluate('navigator.clipboard.readText()')
        self.submit({'lastTopic':None,'bestQuiz':{}})
        self.submit(raw)
        self.assertEqual(p.evaluate("JSON.parse(localStorage.p001_progress).levels['math-functions'].quiz_easy.unlocked"),2)

    def test_fallback_without_web_locks(self):
        p=self.p
        p.add_init_script("Object.defineProperty(navigator,'locks',{value:undefined})")
        p.goto(self.url+'#topic=math-functions')
        wait_for_state(p, "!!localStorage.p001_progress")
        self.assertEqual(p.evaluate("JSON.parse(localStorage.p001_progress).lastTopic"),'math-functions')

    def test_all_lesson_files_and_booklet_headers(self):
        p=self.p
        p.goto(self.url+'?qa=1')
        p.click('#pilot summary')
        p.click('#audit-run')
        p.wait_for_selector('#audit-save:enabled',timeout=45000)
        report=json.loads(p.inner_text('#audit-result'))
        self.assertEqual(report['topics'],144)
        self.assertEqual(report['runtimeErrors'],0)
        for field in ['failed','missingPDF','unconfirmedPDF','gaps']:
            self.assertEqual(report[field],[])

    def test_keyboard_and_reader_at_phone_boundaries(self):
        p=self.p
        p.goto(self.url+'#topic=phys-energy')
        p.wait_for_selector('.topic-heading')
        for width in [320,390,820,821,1280]:
            p.set_viewport_size({'width':width,'height':844})
            if width<=820:
                p.locator('#menu-toggle').press('Enter')
                self.assertEqual(p.evaluate('document.activeElement.id'),'drawer-close')
                p.keyboard.press('Escape')
                self.assertEqual(p.evaluate('document.activeElement.id'),'menu-toggle')
            for mode in ['quick','flip','cram','book','full']:
                if p.is_visible('#mobile-reader-mode'):
                    p.select_option('#mobile-reader-mode',mode)
                else:
                    p.click('[data-mode='+mode+']')
                p.wait_for_selector('#reader[data-reader-mode='+mode+']')
                if mode=='book':
                    p.wait_for_selector('#booklet-link')
                self.assertLessEqual(p.evaluate('document.documentElement.scrollWidth-innerWidth'),0)

    def test_print_and_bookmark(self):
        import fitz
        p=self.p
        p.goto(self.url+'#topic=math-functions')
        p.locator('#reader .bookmark-toggle:visible').first.click()
        wait_for_state(p, "localStorage.p001_bookmarks && JSON.parse(localStorage.p001_bookmarks).topics.includes('math-functions')")
        p.reload()
        p.wait_for_selector('.topic-heading')
        self.assertEqual(p.locator('#reader .bookmark-toggle:visible').first.get_attribute('aria-pressed'),'true')
        p.evaluate("document.body.classList.add('print-full')")
        with fitz.open(stream=p.pdf(format='A4'),filetype='pdf') as doc:
            text=' '.join(page.get_text() for page in doc)
        self.assertIn('Independent review questions',' '.join(text.split()))

    def test_v3_round_trip_and_quota_failure(self):
        p=self.p
        p.goto(self.url)
        self.ready()
        record={'schemaVersion':3,'lastTopic':'math-functions','bestQuiz':{'math-functions':78},
                'playbooks':{'skills-0':{'done':[0,1],'box':1,'streak':1,'last':0,'due':0,'weak':False,'cause':None}}}
        self.submit(record)
        self.assertEqual(p.evaluate("JSON.parse(localStorage.p001_progress).playbooks"),record['playbooks'])
        before=p.evaluate('[localStorage.p001_progress,localStorage.p001_bookmarks,localStorage.p001_preimport]')
        p.evaluate("""() => {
          const save = Storage.prototype.setItem;
          Storage.prototype.setItem=function(key,value) {
            if (key==='p001_progress') throw new DOMException('Test quota','QuotaExceededError');
            save.call(this,key,value);
          };
        }""")
        self.submit({'lastTopic':None,'bestQuiz':{},'bookmarks':{'topics':['math-quadratics']}},False)
        p.click('#import-confirm')
        p.wait_for_selector('#import-error')
        self.assertEqual(p.evaluate('[localStorage.p001_progress,localStorage.p001_bookmarks,localStorage.p001_preimport]'),before)

    def test_wrong_catalog_then_recover(self):
        p=self.p
        self.server.failures['/project-001/study-hub/topics.json']='corrupt'
        p.goto(self.url+'#topic=math-functions')
        p.wait_for_selector('.topic-heading')
        self.assertTrue(any('topics.json?' in x and 'reload=' in x for x in self.server.requests))
        self.assertFalse(p.is_visible('#load-warning'))

    def test_navigation_failure_and_retry(self):
        p = self.p
        p.goto(self.url+'#topic=math-functions')
        p.wait_for_selector('.topic-heading')
        self.ctx.set_offline(True)
        p.click('#search-trigger')
        p.fill('#search-input','ppc')
        p.keyboard.press('Enter')
        p.wait_for_selector('#load-warning button')
        self.assertTrue(p.url.endswith('#topic=math-functions'))
        self.assertIn('Production Planning',p.inner_text('#load-warning'))
        self.ctx.set_offline(False)
        p.click('#load-warning button')
        wait_for_state(p, "document.title.includes('Production Planning')")
        self.assertTrue(p.url.endswith('#topic=production-planning'))

    def test_catalog_defers_parsers_and_recovers_on_first_use(self):
        p = self.p
        p.goto(self.url)
        self.ready()
        self.assertFalse(any('/vendor/' in url for url in self.server.requests))
        self.assertEqual(sum('topics.json?' in url for url in self.server.requests), 1)
        self.server.failures['/project-001/study-hub/vendor/marked-12.0.2.min.js'] = 'corrupt'
        p.evaluate("location.hash='topic=programming'")
        p.wait_for_selector('#load-warning button')
        self.assertIn('marked', p.inner_text('#load-warning'))
        p.click('#load-warning button')
        p.wait_for_selector('.body-content h2')
        self.assertIn('Programming', p.title())
        self.assertTrue(any('marked-' in url and 'retry=' in url for url in self.server.requests))

    def test_reader_notes_keyboard_theme_and_empty_state(self):
        p = self.p
        p.goto(self.url + '#topic=programming')
        p.wait_for_selector('.body-content h2')
        for theme in ['warm', 'dark']:
            p.locator('#theme-toggle').press('Enter')
            self.assertEqual(p.get_attribute('html', 'data-theme'), theme)
        p.reload()
        p.wait_for_selector('.body-content h2')
        self.assertEqual(p.get_attribute('html', 'data-theme'), 'dark')
        p.select_option('#mobile-reader-mode', 'quick')
        p.locator('[data-section=notes-section]').press('Enter')
        self.assertEqual(p.input_value('#mobile-reader-mode'), 'full')
        self.assertTrue(p.locator('#notes-section h2').first.evaluate('h => h === document.activeElement'))
        self.assertGreaterEqual(p.locator('#notes-section h2').first.bounding_box()['y'],
                                p.locator('#topbar').bounding_box()['height'] - 1)
        p.locator('#theme-toggle').press('Enter')
        self.assertEqual(p.get_attribute('html', 'data-theme'), 'white')
        # An empty renderer result and stripped markup have the same reading state.
        # Exercise that boundary without changing a lesson or disabling integrity.
        for body, slug in [('', 'math-functions'), ('<script></script>', 'math-quadratics')]:
            p.evaluate('body => { window.marked.parse = () => body }', body)
            p.evaluate('id => location.hash = "topic=" + id', slug)
            p.wait_for_selector('.notes-empty')
            p.get_by_role('heading', name='Lesson notes aren’t available yet').wait_for()
            p.locator('.notes-empty button').press('Enter')
            p.wait_for_selector('#bookshelf')

    def test_retry_library(self):
        self.retry_case('vendor/js-yaml-4.3.3.min.js','corrupt')

    def test_persistent_failure_no_loop(self):
        p = self.p
        p.route('**/app.js*',lambda route:route.abort())
        p.goto(self.url+'#topic=math-functions')
        p.wait_for_selector('#retry-release-assets')
        with p.expect_navigation():
            p.click('#retry-release-assets')
        p.wait_for_selector('#retry-release-assets')
        self.assertIn('app.js',p.inner_text('#release-warning'))
        self.assertFalse(p.is_visible('#loading-hw'))
        self.assertIsNone(p.evaluate("localStorage.getItem('p001_progress')"))
        self.assertEqual(sum(urlsplit(r).path=='/project-001/study-hub/' for r in self.server.requests),2)

    def test_retry_stale_css(self):
        self.retry_case('style.css','stale')

    def test_retry_stale_script(self):
        self.retry_case('app.js','stale')

    def test_retry_missing_script(self):
        self.retry_case('app.js','drop')

    def retry_case(self,name,kind):
        p = self.p
        path = '/project-001/study-hub/'+name
        self.server.failures[path] = kind
        p.goto(self.url+'#topic=math-functions')
        p.wait_for_selector('#retry-release-assets')
        self.assertIsNone(p.evaluate("localStorage.getItem('p001_progress')"))
        with p.expect_navigation():
            p.click('#retry-release-assets')
        p.wait_for_selector('.topic-heading')
        self.assertFalse(p.is_visible('#release-warning'))
        self.assertTrue(p.url.endswith('/#topic=math-functions'))
        self.assertGreaterEqual(sum(urlsplit(r).path==path for r in self.server.requests),2)
        p.reload()
        p.wait_for_selector('.topic-heading')
        self.assertFalse(p.is_visible('#release-warning'))


if __name__ == '__main__':
    unittest.main(verbosity=2)
