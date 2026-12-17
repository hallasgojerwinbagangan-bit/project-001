"""Exercise the staged Pages paths with service workers enabled in disposable profiles."""
import hashlib
import json
import os
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import threading
import unittest
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

SITE = Path(os.environ.get("PAGES_DIR", "_site")).resolve()
PREFIX = "/project-001/"


class Pages(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def translate_path(self, path):
        path = urlsplit(path).path
        target = (SITE / path.removeprefix(PREFIX)).resolve()
        if not path.startswith(PREFIX) or not target.is_relative_to(SITE):
            return str(SITE / "missing")
        return str(target)

    def do_GET(self):
        path = urlsplit(self.path).path
        self.server.hits.append(path)
        if self.server.later and path.startswith(PREFIX + "study-hub/"):
            name = path.removeprefix(PREFIX + "study-hub/") or "index.html"
            if name in ("index.html", "sw.js", "offline-map.js"):
                base = SITE / "study-hub"
                original = (base / "index.html").read_bytes()
                later = original.replace(b'<html lang="en"', b'<html data-later="1" lang="en"')
                if name == "index.html":
                    data = later
                elif name == "sw.js":
                    data = (base / name).read_bytes() + b"\n/* later */"
                else:
                    text = (base / name).read_text().replace("const VERSION = '", "const VERSION = 'next-")
                    data = text.replace(hashlib.sha256(original).hexdigest(),
                                        hashlib.sha256(later).hexdigest()).encode()
                self.send_response(200)
                self.send_header("Content-Type", self.guess_type(name))
                self.send_header("Content-Length", str(len(data)))
                self.end_headers()
                self.wfile.write(data)
                return
        # Serve a different worker with a broken shell, then restore the
        # original release. Never change the deployment artifact itself.
        if self.server.broken and path.endswith(("/sw.js", "/style.css")):
            data = Path(self.translate_path(path)).read_bytes() + b"\n/* changed */"
            self.send_response(200)
            self.send_header("Content-Type", self.guess_type(path))
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return
        try:
            super().do_GET()
        except (BrokenPipeError, ConnectionResetError):
            pass  # Rapid navigations can cancel in-flight icon and shell downloads.


class Site(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        if not (SITE / "study-hub/sw.js").is_file():
            raise RuntimeError("Stage a clean Pages directory first")
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), Pages)
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.home = f"http://127.0.0.1:{cls.server.server_port}" + PREFIX
        cls.hub = cls.home + "study-hub/"
        cls.pw = sync_playwright().start()
        cls.browser = cls.pw.chromium.launch(executable_path=os.environ.get("CHROME_BIN"), args=["--no-sandbox"])

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.pw.stop()
        cls.server.shutdown()
        cls.server.server_close()

    def setUp(self):
        self.server.later = False
        self.server.hits = []
        self.server.broken = False
        self.ctx = self.browser.new_context(viewport={"width":390,"height":844}, reduced_motion="reduce")
        self.addCleanup(self.ctx.close)
        self.ctx.set_default_timeout(9000)
        self.p = self.ctx.new_page()
        self.errors = []
        self.p.on("pageerror", lambda exc: self.errors.append(str(exc)))

    def tearDown(self):
        self.assertEqual(self.errors, [])

    def ready(self):
        self.p.wait_for_selector("#reader[aria-busy=false]")

    def test_receipt_keyboard_and_home_roundtrip(self):
        p = self.p
        p.goto(self.home)
        for width in (320, 390, 820, 1024, 1320):
            p.set_viewport_size({"width":width, "height":844})
            self.assertLessEqual(p.evaluate("document.documentElement.scrollWidth"), width)
        p.locator("#more").press("Enter")
        self.assertEqual(p.inner_text("#total"), "₱25")
        for control, total in [("less", "₱5"), ("more", "₱201")]:
            p.evaluate("id=>{for(let i=0;i<110;i++)document.getElementById(id).click()}", control)
            self.assertEqual(p.inner_text("#total"), total)
            self.assertTrue(p.is_disabled("#" + control))
        p.locator("header [data-about]").press("Enter")
        self.assertTrue(p.is_visible("dialog[open]"))
        p.keyboard.press("Escape")
        self.assertTrue(p.locator("header [data-about]").evaluate("el=>el===document.activeElement"))
        self.assertEqual(p.evaluate("localStorage.length"), 0)
        self.assertEqual(p.evaluate("document.getAnimations().length"), 0)
        p.locator(".primary").press("Enter")
        p.wait_for_selector(".minimal-landing")
        self.assertEqual(p.url, self.hub)
        p.locator(".minimal-landing .back-to-site").press("Enter")
        p.wait_for_url(self.home)
        p.wait_for_selector(".primary")
        self.assertFalse(p.evaluate("!!navigator.serviceWorker.controller"))

    def test_without_home_script(self):
        self.ctx.route("**/home.js", lambda route: route.abort())
        self.p.goto(self.home)
        self.assertTrue(self.p.is_hidden("#more"))
        self.assertEqual(self.p.inner_text("#total"), "₱23")
        self.p.click(".primary")
        self.p.wait_for_selector(".minimal-landing")

    def test_shared_links_and_shortcuts(self):
        p = self.p
        for old, new, target in [
            ("#topic=phys-energy", "#topic=physics-work-energy-power", ".topic-heading"),
            ("index.html#pack=group-phys-energy.math-functions", "#pack=group-physics-work-energy-power.math-functions", "#reader [data-topic=math-functions]"),
            ("#view=trust", "#view=trust", ".trust-page"),
            ("#view=portfolio", "#view=portfolio", ".trust-page"),
        ]:
            p.goto(self.home + old)
            p.wait_for_url(self.hub + new)
            p.wait_for_selector(target)
        for area in ("academics", "business", "skills"):
            p.goto(self.home + "#pillar=" + area)
            p.wait_for_url(self.hub + "#pillar=" + area)
            p.wait_for_selector(".pillar-workspace-page")
        p.goto(self.home + "#next=https://example.org/")
        p.wait_for_selector(".primary")
        self.assertTrue(p.url.startswith(self.home + "#"))
        p.evaluate("location.hash='topic=math-functions'")
        p.wait_for_selector(".topic-heading")
        self.assertEqual(p.url, self.hub + "#topic=math-functions")
        manifest = self.ctx.request.get(self.hub+"manifest.webmanifest").json()
        for field in ("id","scope","start_url"):
            self.assertEqual(manifest[field], "./")
        for icon in manifest["icons"]:
            self.assertTrue(self.ctx.request.get(self.hub + icon["src"]).ok)

    def test_offline_scope_missing_lesson_reconnect_and_cache_repair(self):
        p = self.p
        p.goto(self.hub + "#topic=math-functions")
        p.wait_for_selector(".topic-heading")
        p.wait_for_function("!!navigator.serviceWorker.controller")
        p.wait_for_function("""async()=> (await caches.keys()).some(k=>k.endsWith(':lessons')) &&
          (await caches.match('content/math/01-functions.md',{ignoreSearch:true}))!==undefined""")
        self.assertTrue(all(path.startswith(PREFIX + "study-hub/") for path in self.server.hits))
        self.assertFalse(any(path.endswith(".pdf") for path in self.server.hits))
        self.assertEqual(p.evaluate("navigator.serviceWorker.ready.then(r=>r.scope)"), self.hub)
        p.locator("#reader .bookmark-toggle:visible").first.click()
        p.wait_for_function("localStorage.p001_bookmarks && JSON.parse(localStorage.p001_bookmarks).topics.includes('math-functions')")
        self.ctx.set_offline(True)
        p.reload()
        p.wait_for_selector(".topic-heading")
        self.assertIn("Functions", p.title())
        self.assertTrue(p.evaluate("JSON.parse(localStorage.p001_bookmarks).topics.includes('math-functions')"))
        p.evaluate("location.hash='topic=math-quadratics'")
        p.wait_for_selector("#load-warning:not(.hidden)")
        # The failed lesson should never replace the current lesson or its URL.
        self.assertTrue(p.url.endswith("#topic=math-functions"))
        self.assertIn("Quadratic", p.inner_text("#load-warning"))
        self.ctx.set_offline(False)
        p.click("#load-warning button")
        p.wait_for_function("document.title.includes('Quadratic')")
        self.assertTrue(p.url.endswith("#topic=math-quadratics"))
        p.evaluate("""async()=>{
          const name=(await caches.keys()).find(n=>n.includes(':shell:'));
          await (await caches.open(name)).put('app.js',new Response('invalid'));
        }""")
        p.reload()
        p.wait_for_selector(".topic-heading")
        self.assertTrue(p.is_hidden("#release-warning"))
        self.assertIn("Quadratic", p.title())
        self.assertTrue(p.evaluate("JSON.parse(localStorage.p001_bookmarks).topics.includes('math-functions')"))

    def test_failed_update_retains_verified_release(self):
        p = self.p
        p.goto(self.hub)
        p.wait_for_selector(".minimal-landing")
        p.wait_for_function("!!navigator.serviceWorker.controller")
        self.server.broken = True
        result = p.evaluate("""async()=>{
          const reg=await navigator.serviceWorker.ready;
          const done=new Promise(resolve=>reg.addEventListener('updatefound',()=>{
            const candidate=reg.installing;
            candidate.onstatechange=()=>{if (['installed','redundant'].includes(candidate.state)) resolve(candidate.state)};
          },{once:true}));
          await reg.update();
          return Promise.race([done,new Promise(resolve=>setTimeout(()=>resolve('timeout'),8000))]);
        }""")
        self.assertEqual(result,"redundant")
        self.ctx.set_offline(True)
        p.reload()
        p.wait_for_selector(".minimal-landing")
        self.server.broken = False
        self.ctx.set_offline(False)
        p.evaluate("navigator.serviceWorker.ready.then(r=>r.update()).then(()=>true)")
        p.reload()
        p.wait_for_selector(".minimal-landing")
        self.assertTrue(p.is_hidden("#release-warning"))

    def test_rollback_waits_for_old_tabs_and_preserves_opened_lessons(self):
        # Restore the actual staged bytes over a simulated later release.
        self.server.later = True
        p = self.p
        p.goto(self.hub + "#topic=math-functions")
        p.wait_for_selector(".topic-heading")
        p.wait_for_function("!!navigator.serviceWorker.controller && !!document.documentElement.dataset.later")
        p.wait_for_function("async()=>!!await caches.match('content/math/01-functions.md',{ignoreSearch:true})")
        p.wait_for_function("!!localStorage.p001_checkpoint_v1")
        before = p.evaluate("localStorage.p001_checkpoint_v1")
        self.server.later = False
        p.evaluate("navigator.serviceWorker.ready.then(r=>r.update()).then(()=>true)")
        p.wait_for_function("async()=>!!(await navigator.serviceWorker.ready).waiting")
        self.assertTrue(p.evaluate("!!document.documentElement.dataset.later"))
        # A tab outside the scope can observe activation without keeping the old worker alive.
        observer = self.ctx.new_page()
        observer.goto(self.home)
        p.close()
        observer.wait_for_function("""async()=> {
          const reg = await navigator.serviceWorker.getRegistration('./study-hub/');
          return reg && !reg.waiting && reg.active?.state==='activated' &&
            !(await caches.keys()).some(name=>name.includes(':shell:next-'));
        }""")
        self.assertEqual(observer.evaluate("localStorage.p001_checkpoint_v1"),before)
        self.ctx.set_offline(True)
        observer.goto(self.hub + "#topic=math-functions")
        observer.wait_for_selector(".topic-heading")
        self.assertFalse(observer.evaluate("!!document.documentElement.dataset.later"))
        self.assertIn("Functions", observer.title())

    def test_portrait_is_optional(self):
        p = self.p
        p.goto(self.hub + "#view=trust")
        p.wait_for_selector(".trust-page")
        photo = PREFIX + "study-hub/assets/jerwin-hallasgo.webp"
        self.assertNotIn(photo, self.server.hits)
        p.evaluate("localStorage.p001_low_data='true'")
        p.reload()
        p.click(".trust-page [data-about]")
        p.wait_for_selector("#about-modal[open]")
        self.assertTrue(p.is_hidden("#about-photo"))
        self.assertNotIn(photo, self.server.hits)
        p.evaluate("localStorage.p001_low_data='false'")
        p.reload()
        p.click(".trust-page [data-about]")
        p.wait_for_selector("#about-photo:visible")
        self.assertIn(photo, self.server.hits)

    def test_library_and_public_compatibility_paths(self):
        catalog = json.loads((SITE / "study-hub/topics.json").read_bytes())
        for topic in catalog:
            for field in ("path", "pdf"):
                rel = topic[field]
                self.assertEqual((SITE/rel).read_bytes(), (SITE/"study-hub"/rel).read_bytes())
        for path in ["pdfs/math-functions.pdf","content/skills/math/01-functions.md","topics.json"]:
            self.assertTrue(self.ctx.request.get(self.home + path).ok)
        p = self.p
        p.goto(self.hub + "?qa=1")
        p.click("#pilot summary")
        p.click("#audit-run")
        p.wait_for_selector("#audit-save:enabled", timeout=90000)
        results = json.loads(p.inner_text("#audit-result"))
        self.assertEqual(results["topics"],144)
        self.assertEqual(results["runtimeErrors"],0)
        for key in ("missingPDF","unconfirmedPDF","failed","gaps"):
            self.assertEqual(results[key],[],key)


if __name__ == "__main__":
    unittest.main(verbosity=2)
