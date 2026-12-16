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

ROOT = Path(__file__).resolve().parents[1]


class Server(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def translate_path(self, path):
        relative = urlsplit(path).path.removeprefix('/project-001/')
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
            body = body.replace(b'hallweng-', b'previous-')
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
        cls.url = f'http://127.0.0.1:{cls.server.server_port}/project-001/'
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
        self.ctx = self.browser.new_context(viewport={'width':390,'height':844}, reduced_motion='reduce')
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

    def test_old_tab_does_not_erase_import(self):
        p,other = self.p,self.ctx.new_page()
        for tab in [p,other]:
            tab.goto(self.url)
            self.ready(tab)
        self.submit({'lastTopic':'math-functions','bestQuiz':{'math-functions':91}})
        other.goto(self.url+'#topic=math-quadratics')
        other.wait_for_selector('.topic-heading')
        other.wait_for_function("JSON.parse(localStorage.p001_progress).lastTopic==='math-quadratics'")
        self.assertEqual(other.evaluate('JSON.parse(localStorage.p001_progress).bestQuiz'),{'math-functions':91})

    def test_import_cancel_and_invalid_code(self):
        p = self.p
        p.goto(self.url+'#topic=math-functions')
        p.wait_for_function("!!localStorage.p001_progress")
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
        p = self.p
        p.goto(self.url)
        self.ready()
        self.menu()
        p.click('#open-pack')
        p.fill('#pack-code',json.dumps({'brand':'HALLWENG','version':1,
            'topics':[{'id':'phys-energy'}],'bestQuiz':{'phys-energy':99}}))
        p.click('#pack-submit')
        self.assertTrue(p.url.endswith('#pack=group-physics-work-energy-power'))
        p.reload()
        p.wait_for_selector('#reader [data-topic="physics-work-energy-power"]')
        self.assertIsNone(p.evaluate("localStorage.getItem('p001_progress')"))

    def test_simultaneous_writes_keep_both_sessions(self):
        p,other=self.p,self.ctx.new_page()
        for tab in (p,other):
            tab.goto(self.url)
            self.ready(tab)
        p.evaluate("""() => {navigator.locks.request('hallweng-progress', () =>
          new Promise(resolve=>window.releaseLock=resolve))}""")
        p.wait_for_function("typeof window.releaseLock==='function'")
        for tab,name in [(p,'math-functions'),(other,'math-quadratics')]:
            tab.goto(self.url+'#topic='+name)
            tab.wait_for_selector('.topic-heading')
        p.evaluate("releaseLock()")
        other.wait_for_selector('#save-warning')
        p.wait_for_function("Object.keys(localStorage).some(k=>k.startsWith('p001_recovery_'))")
        saved=p.evaluate("""Object.keys(localStorage).filter(k=>k==='p001_progress' ||
          k.startsWith('p001_recovery_')).map(k=>JSON.parse(localStorage[k]).lastTopic)""")
        self.assertCountEqual(saved,['math-functions','math-quadratics'])

    def test_restore_and_invalidated_preview(self):
        p,other=self.p,self.ctx.new_page()
        for tab in (p,other):
            tab.goto(self.url)
            self.ready(tab)
        old={'lastTopic':'math-functions','bestQuiz':{'math-functions':82}}
        self.submit(old)
        self.submit({'lastTopic':None},False)
        other.goto(self.url+'#topic=math-quadratics')
        other.wait_for_function("JSON.parse(localStorage.p001_progress).lastTopic==='math-quadratics'")
        p.click('#import-confirm')
        p.wait_for_selector('#import-error')
        p.click('#import-cancel')
        self.assertEqual(p.evaluate('JSON.parse(localStorage.p001_progress).bestQuiz'),old['bestQuiz'])
        self.submit({'lastTopic':'phys-energy','bestQuiz':{'phys-energy':97}})
        self.assertEqual(p.evaluate('JSON.parse(localStorage.p001_progress).bestQuiz'),{'physics-work-energy-power':97})
        p.once('dialog',lambda dialog:dialog.accept())
        self.menu()
        p.click('#undo-import')
        p.wait_for_function("JSON.parse(localStorage.p001_progress).bestQuiz['math-functions']===82")

    def test_quiz_and_round_trip(self):
        p=self.p
        self.ctx.grant_permissions(['clipboard-read','clipboard-write'])
        p.goto(self.url+'#topic=math-functions')
        p.click('#jump-quiz')
        for letter in 'BCADBACDCA':
            if p.is_visible('#next-assessment-batch'):
                p.click('#next-assessment-batch')
            p.locator('.assessment-card:not([data-done])').first.locator('.quiz-choice').nth('ABCD'.index(letter)).click()
        p.wait_for_function("JSON.parse(localStorage.p001_progress).bestQuiz['math-functions']===100")
        p.reload()
        p.wait_for_selector('.topic-heading')
        self.menu()
        p.click('#export-btn')
        p.wait_for_function("async()=>!!(await navigator.clipboard.readText())")
        raw=p.evaluate('navigator.clipboard.readText()')
        self.submit({'lastTopic':None,'bestQuiz':{}})
        self.submit(raw)
        self.assertEqual(p.evaluate("JSON.parse(localStorage.p001_progress).levels['math-functions'].quiz_easy.unlocked"),2)

    def test_fallback_without_web_locks(self):
        p=self.p
        p.add_init_script("Object.defineProperty(navigator,'locks',{value:undefined})")
        p.goto(self.url+'#topic=math-functions')
        p.wait_for_function("!!localStorage.p001_progress")
        self.assertEqual(p.evaluate("JSON.parse(localStorage.p001_progress).lastTopic"),'math-functions')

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
        p.wait_for_function("document.title.includes('Production Planning')")
        self.assertTrue(p.url.endswith('#topic=production-planning'))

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
        self.assertEqual(sum(urlsplit(r).path=='/project-001/' for r in self.server.requests),2)

    def test_retry_stale_css(self):
        self.retry_case('style.css','stale')

    def test_retry_stale_script(self):
        self.retry_case('app.js','stale')

    def test_retry_missing_script(self):
        self.retry_case('app.js','drop')

    def retry_case(self,name,kind):
        p = self.p
        path = '/project-001/'+name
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
