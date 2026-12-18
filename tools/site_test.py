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
from browser_wait import wait_for_state, wait_until_true
from release import legacy_downloads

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
        # Browser offline emulation can leave the service worker online.
        # Fail the origin too, so an uncached request really cannot succeed.
        if getattr(self.server, "unavailable", None) == path:
            self.send_error(503)
            return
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


class Compatibility(unittest.TestCase):
    def test_alias_guard_never_repairs_during_verification(self):
        from tempfile import TemporaryDirectory
        with TemporaryDirectory() as folder:
            repo = Path(folder).resolve()
            src = repo / "study-hub" / "topics.json"
            src.parent.mkdir()
            src.write_bytes(b"new")
            alias = repo / "topics.json"
            names = {"topics.json", "index.html", "sw.js"}
            with self.assertRaisesRegex(ValueError, "Missing or stale"):
                legacy_downloads(repo, names)
            self.assertFalse(alias.exists())
            alias.write_bytes(b"old")
            with self.assertRaisesRegex(ValueError, "Missing or stale"):
                legacy_downloads(repo, names)
            self.assertEqual(alias.read_bytes(), b"old")
            self.assertEqual(legacy_downloads(repo, names, sync=True), 1)
            self.assertEqual(alias.read_bytes(), b"new")
            self.assertFalse((repo / "sw.js").exists())
            alias.unlink()
            alias.symlink_to(src)
            with self.assertRaisesRegex(ValueError, "Unsafe"):
                legacy_downloads(repo, names, sync=True)
            with self.assertRaisesRegex(ValueError, "Unsafe"):
                legacy_downloads(repo, {"content/../index.html"}, sync=True)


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
        self.server.unavailable = None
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

    def test_async_checks_require_a_true_result(self):
        self.p.evaluate("window.polls = 0")
        wait_until_true(self.p, "async()=>{await Promise.resolve();return ++window.polls === 3}")
        self.assertEqual(self.p.evaluate("window.polls"), 3)
        with self.assertRaisesRegex(AssertionError, "did not become true"):
            wait_until_true(self.p, "async()=>false", timeout=90)

    def test_script_policy_and_referrer_on_both_pages(self):
        self.p.add_init_script("""window.violations = [];
          document.addEventListener('securitypolicyviolation', e => violations.push(e.effectiveDirective))""")
        for url in (self.home, self.hub + "#topic=programming"):
            with self.subTest(url=url):
                self.p.goto(url)
                if url != self.home:
                    self.p.wait_for_selector(".topic-heading")
                self.assertEqual(self.p.evaluate("violations"), [])
                self.assertEqual(self.p.locator('meta[name=referrer]').get_attribute("content"), "no-referrer")
                self.p.evaluate("""() => {
                  window.blockedDirectives = [];
                  document.addEventListener('securitypolicyviolation', e => blockedDirectives.push(e.effectiveDirective));
                  const probe = document.createElement('script');
                  probe.textContent = 'window.unapprovedScriptRan = true';
                  document.head.append(probe);
                  probe.remove();
                }""")
                wait_for_state(self.p, "blockedDirectives.some(d => d.startsWith('script-src'))")
                self.assertFalse(self.p.evaluate("!!window.unapprovedScriptRan"))

    def test_print_photo(self):
        # A new context for each screen avoids reusing a larger cached candidate.
        for width, scale in [(320, 1), (390, 2), (390, 3), (820, 1), (1280, 1)]:
            with self.subTest(width=width, scale=scale):
                page = self.browser.new_page(viewport={"width": width, "height": 844},
                                             device_scale_factor=scale, reduced_motion="reduce")
                try:
                    page.goto(self.home)
                    photo = page.locator(".proof img")
                    self.assertTrue(photo.evaluate("img => img.complete && img.naturalWidth > 0"))
                    sizes = page.evaluate("""() => performance.getEntriesByType('resource')
                        .filter(r => r.name.includes('/assets/print-cat')).map(r => r.encodedBodySize)""")
                    self.assertEqual(len(sizes), 1)
                    self.assertTrue(0 < sizes[0] < 20000)
                finally:
                    page.close()
        # Exercise the fallback without AVIF selection or the homepage script.
        def fallback(route):
            response = route.fetch()
            html = response.text().replace('type="image/avif"', 'type="image/unsupported"')
            route.fulfill(response=response, body=html)
        pending = []
        self.p.route(self.home, fallback)
        self.p.route("**/home.js*", lambda route: route.abort())
        self.p.route("**/assets/print-cat.jpg*", lambda route: pending.append(route))
        self.p.goto(self.home, wait_until="domcontentloaded")
        self.p.evaluate("document.fonts.ready.then(() => true)")
        frame = self.p.locator(".proof picture")
        before = frame.bounding_box()
        self.assertGreater(before["height"], 0)
        self.assertIn("data:image/jpeg", frame.evaluate("el => getComputedStyle(el).backgroundImage"))
        self.assertEqual(len(pending), 1)
        pending[0].continue_()
        self.p.wait_for_load_state()
        self.assertEqual(frame.bounding_box(), before)
        self.assertTrue(self.p.locator(".proof img").evaluate(
            "img => new URL(img.currentSrc).pathname.endsWith('.jpg') && img.naturalWidth > 0"))

    def test_phone_intro_artwork_and_hub_spacing(self):
        p = self.p
        for width, height in ((320, 568), (390, 844), (430, 932), (540, 960)):
            with self.subTest(width=width):
                p.set_viewport_size({"width": width, "height": height})
                p.goto(self.home)
                p.evaluate("document.fonts.ready.then(() => true)")
                purpose = p.locator(".intro .purpose")
                self.assertEqual(purpose.inner_text(), "Free lessons for school, skills and business.")
                box = purpose.bounding_box()
                self.assertLessEqual(box["y"] + box["height"], p.locator("h1").bounding_box()["y"])
                self.assertLessEqual(p.evaluate("document.documentElement.scrollWidth"), width)
                photo = p.locator(".print").bounding_box()
                stub = p.locator(".stub").bounding_box()
                # The cat's head ends about halfway across and two thirds down
                # this rotated print. Leave room for the moving, serrated edge.
                self.assertTrue(stub["x"] >= photo["x"] + .5 * photo["width"]
                                or stub["y"] >= photo["y"] + .7 * photo["height"] + 16)
                self.assertLess(stub["y"] + stub["height"] + 16, p.locator(".collection").bounding_box()["y"])
                p.locator(".primary").click()
                self.ready()
                p.wait_for_selector(".minimal-landing .imprint-label")
                p.evaluate("document.fonts.ready.then(() => true)")
                header = p.locator("#topbar").bounding_box()
                label = p.locator(".imprint-label").bounding_box()
                gap = label["y"] - header["y"] - header["height"]
                self.assertGreaterEqual(gap, 16)
                self.assertLessEqual(gap, 44)

    def test_home_header_actions(self):
        p = self.p
        p.goto(self.home)
        p.evaluate("document.fonts.ready.then(() => true)")
        for width in (320, 360, 389, 390, 430, 525, 526, 680, 681, 820, 821, 1024, 1280):
            with self.subTest(width=width):
                p.set_viewport_size({"width": width, "height": 740})
                boxes = p.locator("header .brand, header nav > *").evaluate_all("""nodes => nodes.map(node => {
                    const {left, right, top, width, height} = node.getBoundingClientRect();
                    return {left, right, middle:top + height/2, width, height};
                })""")
                self.assertEqual(len(boxes), 4)
                for previous, action in zip(boxes, boxes[1:]):
                    self.assertGreaterEqual(min(action["width"], action["height"]), 48)
                    self.assertAlmostEqual(previous["middle"], action["middle"], delta=1)
                    self.assertLessEqual(previous["right"], action["left"])
                    self.assertLessEqual(action["right"], width)
        p.set_viewport_size({"width": 320, "height": 640})
        p.locator("header .brand").focus()
        for selector in ("header .hub-link", "header .tool-link", "header [data-about]"):
            p.keyboard.press("Tab")
            self.assertTrue(p.locator(selector).evaluate("el => el === document.activeElement"))
        p.keyboard.press("Enter")
        self.assertTrue(p.is_visible("#panel[open]"))
        p.keyboard.press("Escape")
        self.assertTrue(p.locator("header [data-about]").evaluate("el => el === document.activeElement"))

    def test_receipt_lesson_shortcut(self):
        p = self.p
        p.goto(self.home)
        p.get_by_role("link", name="See how the price works").press("Enter")
        p.wait_for_selector("#overview-section p")
        self.assertEqual(p.url, self.hub + "#topic=math-functions")
        p.go_back()
        self.assertTrue(p.is_visible(".intro .primary"))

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
        self.assertTrue(p.is_hidden(".minimal-landing .back-to-site"))
        p.locator("#home-btn").press("Enter")
        p.wait_for_url(self.home)
        p.wait_for_selector(".primary")
        self.assertFalse(p.evaluate("!!navigator.serviceWorker.controller"))

    def test_study_sidebar_home_navigation(self):
        p = self.p
        for width in (320, 390, 1280):
            with self.subTest(width=width):
                p.set_viewport_size({"width": width, "height": 844})
                p.goto(self.hub + "#pillar=academics")
                self.ready()
                self.assertTrue(p.get_by_role("button", name="Open Bookshelf").is_visible())
                p.locator(".pillar-back[data-home]").press("Enter")
                self.assertTrue(p.locator(".minimal-landing").is_visible())
                p.locator('[data-pillar="academics"]').first.click()
                if width <= 820:
                    p.locator("#menu-toggle").click()
                sidebar = p.locator("#sidebar")
                self.assertTrue(sidebar.locator("#menu-bookmarks").is_visible())
                self.assertTrue(sidebar.locator(".menu-utilities summary").is_visible())
                self.assertEqual(sidebar.locator(".back-to-site").count(), 0)
                self.assertLessEqual(p.evaluate("document.documentElement.scrollWidth"), width)
                if width <= 820:
                    p.locator("#drawer-close").press("Enter")
                p.locator("#home-btn").press("Enter")
                p.wait_for_url(self.home)
                self.assertTrue(p.locator(".primary").is_visible())

    def test_sticky_header_and_motion_preference(self):
        p = self.p
        p.goto(self.home)
        def layers():
            return p.evaluate("""() => {
              const matrix = q => getComputedStyle(document.querySelector(q)).transform;
              return [matrix('.print'), matrix('.stub')];
            }""")
        initial = layers()
        p.evaluate("scrollTo(0, 220)")
        self.assertEqual(p.locator("header").bounding_box()["y"], 0)
        self.assertEqual(layers(), initial)
        p.emulate_media(reduced_motion="no-preference")
        wait_for_state(p, "document.querySelector('.press').style.getPropertyValue('--picture-y') !== ''")
        moved = layers()
        for before, after in zip(initial, moved):
            self.assertNotEqual(before, after)
        p.emulate_media(reduced_motion="reduce")
        self.assertEqual(layers(), initial)
        p.locator(".tool-link").press("Enter")
        p.wait_for_url(self.home + "#freelance")
        self.assertGreaterEqual(p.locator("#quote-title").bounding_box()["y"], p.locator("header").bounding_box()["height"])
        self.assertEqual(p.locator("header").bounding_box()["y"], 0)
        p.locator("header .brand").press("Enter")
        self.assertEqual(p.evaluate("scrollY"), 0)

    def test_freelance_quote_and_clipboard_fallback(self):
        p = self.p
        p.set_viewport_size({"width":320, "height":640})
        p.add_init_script("Object.defineProperty(navigator,'clipboard',{value:undefined})")
        p.goto(self.home + "#freelance")
        self.assertEqual(p.inner_text("#quote-total"), "₱1,100")
        p.fill("#hours", "1.5")
        p.fill("#rate", "250.25")
        p.fill("#expenses", "0")
        self.assertEqual(p.inner_text("#quote-total"), "₱375.38")
        p.locator("#copy-quote").press("Enter")
        self.assertIn("₱375.38", p.input_value("#quote-text"))
        self.assertTrue(p.is_visible("#quote-text"))
        for selector, value in [("#expenses","-1"), ("#hours",""), ("#rate","0"), ("#hours","0.001")]:
            p.fill(selector, value)
            self.assertTrue(p.is_hidden("#quote-text"))
            self.assertTrue(p.is_disabled("#copy-quote"))
            self.assertEqual(p.inner_text("#quote-total"), "—")
            self.assertTrue(p.inner_text("#quote-error"))
            p.fill(selector, "1")
        self.assertEqual(p.inner_text("#quote-total"), "₱2")
        self.assertTrue(p.is_enabled("#copy-quote"))
        self.assertLessEqual(p.evaluate("document.documentElement.scrollWidth"), 320)
        self.assertEqual(p.evaluate("localStorage.length"), 0)

    def test_footer_groups_resources_and_restores_focus(self):
        page = self.p
        page.goto(self.home)
        footer = page.get_by_role("contentinfo")
        note = footer.locator("p")
        menu = footer.get_by_role("navigation", name="Study resources")
        pdf = menu.get_by_role("link", name="Lesson PDFs")
        guide = menu.get_by_role("button", name="How it works")
        guide.wait_for()
        page.evaluate("document.fonts.ready")
        for width in (1366, 821, 820, 768, 390, 320):
            with self.subTest(width=width):
                page.set_viewport_size({"width": width, "height": 640})
                a, b, text = pdf.bounding_box(), guide.bounding_box(), note.bounding_box()
                self.assertAlmostEqual(a["y"], b["y"], delta=1)
                gap = b["x"] - a["x"] - a["width"]
                self.assertGreaterEqual(gap, 16)
                self.assertLessEqual(gap, 40)
                if width >= 821:
                    self.assertGreater(a["x"] - text["x"] - text["width"], gap)
                elif width <= 390:
                    self.assertGreater(a["y"], text["y"] + text["height"])
                for box in (a, b):
                    self.assertGreaterEqual(min(box["width"], box["height"]), 48)
                self.assertTrue(footer.evaluate("f => f.scrollWidth <= f.clientWidth"))
        pdf.focus()
        page.keyboard.press("Tab")
        self.assertTrue(guide.evaluate("g => g === document.activeElement"))
        page.keyboard.press("Enter")
        page.wait_for_selector("#panel[open]")
        page.keyboard.press("Escape")
        page.wait_for_selector("#panel", state="hidden")
        self.assertTrue(guide.evaluate("g => g === document.activeElement"))
        footer.evaluate("f => f.ownerDocument.documentElement.style.fontSize = '200%'")
        self.assertTrue(footer.evaluate("f => f.scrollWidth <= f.clientWidth"))
        pdf.press("Enter")
        page.wait_for_url(self.home + "booklets.html")

    def test_booklets_without_javascript(self):
        context = self.browser.new_context(java_script_enabled=False, viewport={"width":320,"height":740})
        self.addCleanup(context.close)
        page = context.new_page()
        page.goto(self.home)
        self.assertTrue(page.locator('a[href="./booklets.html"]').is_visible())
        page.goto(self.hub)
        page.get_by_role("link", name="Browse lesson PDFs by subject").click()
        page.wait_for_url(self.home + 'booklets.html')
        catalog = json.loads((SITE / "study-hub/topics.json").read_bytes())
        links = page.locator('li a')
        self.assertCountEqual(links.evaluate_all("links=>links.map(a=>a.getAttribute('href'))"),
                              ['./study-hub/' + entry['pdf'] for entry in catalog])
        self.assertLessEqual(page.evaluate('document.documentElement.scrollWidth'), 320)
        self.assertTrue(links.evaluate_all('''items => items.every(link => {
            const tag = getComputedStyle(link, '::after');
            return tag.whiteSpace === 'nowrap' && link.scrollWidth <= link.clientWidth;
        })'''))
        self.assertFalse(any(path.endswith('.pdf') for path in self.server.hits))
        self.assertEqual(self.ctx.request.head(links.first.evaluate('a=>a.href')).status, 200)

    def test_without_home_script(self):
        self.ctx.route("**/home.js*", lambda route: route.abort())
        self.p.goto(self.home)
        self.assertTrue(self.p.is_hidden("#more"))
        self.assertTrue(self.p.is_hidden("#freelance"))
        self.assertTrue(self.p.is_hidden(".tool-link"))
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
        self.assertEqual(manifest["name"], "KitePorch Study Hub")
        self.assertEqual(manifest["short_name"], "KitePorch")
        for field in ("id","scope","start_url"):
            self.assertEqual(manifest[field], "./")
        for icon in manifest["icons"]:
            self.assertTrue(self.ctx.request.get(self.hub + icon["src"]).ok)

    def test_sidebar_information_on_phone_and_desktop(self):
        p = self.p
        for width, height in ((320, 568), (390, 844), (1280, 800)):
            with self.subTest(width=width):
                p.set_viewport_size({"width": width, "height": height})
                p.goto(self.hub)
                self.ready()
                if width <= 820:
                    p.locator("#menu-toggle").press("Enter")
                group = p.get_by_role("group", name="KitePorch information")
                about = group.get_by_role("button", name="About us Who built KitePorch", exact=True)
                charter = group.get_by_role("link", name="Trust Charter Privacy & accessibility", exact=True)
                p.evaluate("document.fonts.ready")
                self.assertEqual(charter.get_attribute("href"), "#view=trust")
                self.assertFalse(p.locator(".menu-utilities").evaluate("el => el.open"))
                for control in (about, charter):
                    box = control.bounding_box()
                    self.assertGreaterEqual(min(box["height"], box["width"]), 48)
                    self.assertLessEqual(box["y"] + box["height"], height)
                    self.assertTrue(control.evaluate("el => el.scrollWidth <= el.clientWidth"))
                about.press("Space")
                self.assertTrue(p.is_visible("#about-modal[open]"))
                p.keyboard.press("Escape")
                self.assertTrue(about.evaluate("el => el === document.activeElement"))
                p.keyboard.press("Tab")
                self.assertTrue(charter.evaluate("el => el.matches(':focus-visible')"))
                p.keyboard.press("Enter")
                p.wait_for_selector(".trust-page")
                self.assertEqual(p.url, self.hub + "#view=trust")
                self.assertEqual(p.evaluate("document.activeElement.id"), "reader")
                if width <= 820:
                    self.assertTrue(p.locator("#sidebar").evaluate("el => el.inert"))
                p.go_back()
                p.wait_for_selector(".minimal-landing")
                self.assertEqual(p.url, self.hub)

    def test_study_level_modal_and_bookshelf(self):
        p = self.p
        p.goto(self.hub)
        self.ready()
        p.locator("#start-first").click()
        trigger = p.locator("button#home-context")
        trigger.wait_for()
        self.assertTrue(p.locator("#sidebar").evaluate("el => el.inert"))
        self.assertEqual(p.inner_text("#home-level-name"), "College (Broad)")
        self.assertEqual(p.inner_text("#level-summary"), "38 of 81 topics")
        modal = p.locator("#study-level-modal[open]")
        for width, height in ((320, 568), (390, 844), (820, 800), (1280, 800)):
            with self.subTest(width=width):
                p.set_viewport_size({"width": width, "height": height})
                self.assertEqual(p.locator(".study-level-trigger:visible").count(), 1)
                trigger.press("Enter")
                modal.wait_for()
                self.assertEqual(modal.locator("[data-study-level]").count(), 3)
                self.assertTrue(modal.locator("[aria-current=true]:focus").is_visible())
                self.assertTrue(modal.evaluate("""el => el.scrollWidth <= el.clientWidth &&
                    [...el.querySelectorAll('button')].every(button => {
                        const r = button.getBoundingClientRect();
                        return r.width >= 44 && r.height >= 44 && r.top >= 0 &&
                            r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth;
                    })"""))
                p.locator("#level-close").press("Shift+Tab")
                self.assertTrue(p.is_visible("[data-study-level=review_college]:focus"))
                p.keyboard.press("Tab")
                self.assertEqual(p.evaluate("document.activeElement.id"), "level-close")
                p.keyboard.press("Escape")
                self.assertEqual(p.evaluate("document.activeElement.id"), "home-context")
                self.assertLessEqual(p.evaluate("document.documentElement.scrollWidth"), width)

        p.set_viewport_size({"width": 390, "height": 844})
        wait_for_state(p, "document.querySelector('#sidebar').inert")
        p.locator("#theme-toggle").click()
        trigger.click()
        p.mouse.click(3, 3)
        self.assertFalse(modal.is_visible())
        self.assertEqual(p.inner_text("#home-level-name"), "College (Broad)")
        trigger.click()
        modal.locator("[data-study-level=senior_high]").click()
        self.assertEqual(p.inner_text("#level-summary"), "49 of 81 topics")
        self.assertEqual(p.evaluate("localStorage.p001_student_context"), "senior_high")
        p.locator("#home-shelf").click()
        p.wait_for_selector("#shelf-stage")
        self.assertEqual(p.inner_text("#library-count"), "49 of 81 topics · Senior High")
        p.locator("#menu-bookmarks").click()
        p.locator("#back-menu").click()
        self.assertTrue(p.locator(".bs-school").is_visible())
        self.assertEqual(p.locator("#book-prev,#open-book").count(), 0)
        p.locator("#drawer-close").click()
        p.locator("#menu-toggle").click()
        self.assertEqual(p.locator("#shelf-stage,#open-book").count(), 0)
        p.locator("#drawer-close").click()
        p.reload()
        self.ready()
        self.assertEqual(p.inner_text("#home-level-name"), "Senior High")
        for pillar in ("skills", "business"):
            p.locator(f"#reader [data-pillar={pillar}]").click()
            self.assertEqual(p.locator(".study-level-trigger:visible").count(), 0)
        p.goto(self.hub + "#topic=math-functions")
        p.wait_for_selector(".topic-heading")
        p.locator("button#student-context").click()
        modal.locator("[data-study-level=review_college]").click()
        self.assertTrue(p.is_visible(".topic-heading"))
        self.assertEqual(p.inner_text("#reader-level-name"), "College entrance review")
        self.assertEqual(p.evaluate("document.activeElement.id"), "student-context")
        p.goto(self.hub + "#pillar=academics")
        trigger.wait_for()
        self.assertEqual(p.inner_text("#level-summary"), "16 of 81 topics")

    def test_category_selection_has_one_book_entry(self):
        p = self.p
        duplicate = "#shelf-stage,#book-prev,#book-next,.shelf-dots,#open-book,.shelf-hint,.workspace-sidebar-plan"
        for width in (320, 390, 1366):
            p.set_viewport_size({"width": width, "height": 844})
            for pillar in ("academics", "skills", "business"):
                with self.subTest(width=width, pillar=pillar):
                    p.goto(self.hub + "#pillar=" + pillar)
                    self.ready()
                    if width <= 820:
                        p.locator("#menu-toggle").click()
                    nav = p.locator("#topic-nav")
                    self.assertEqual(nav.locator(duplicate).count(), 0)
                    self.assertFalse(p.locator("#library-count").is_visible())
                    self.assertTrue(nav.locator("#menu-bookmarks").is_visible())
                    self.assertTrue(p.locator(".menu-utilities summary").is_visible())
                    self.assertEqual(nav.locator("#menu-review").count(), int(pillar == "academics"))
                    nav.locator("#menu-bookmarks").click()
                    nav.locator("#back-menu").press("Enter")
                    self.assertEqual(nav.locator(duplicate).count(), 0)
                    self.assertTrue(nav.locator("#menu-review:focus,#menu-bookmarks:focus").is_visible())
                    if pillar == "academics":
                        nav.locator("#menu-review").click()
                        nav.locator("#back-menu").click()
                        self.assertEqual(nav.locator(duplicate).count(), 0)
                    if width <= 820:
                        p.locator("#drawer-close").click()
                    self.assertLessEqual(p.evaluate("document.documentElement.scrollWidth"), width)
                    if pillar == "academics":
                        p.locator("#home-shelf").click()
                        p.wait_for_selector("#bookshelf")
                        p.locator("#bookshelf .bs-item[data-topic=programming]").first.click()
                        lesson_id = "programming"
                    else:
                        group = p.locator("#reader .reading-group").first
                        group.locator("summary").click()
                        lesson = group.locator("[data-topic]").first
                        lesson_id = lesson.get_attribute("data-topic")
                        lesson.click()
                    p.wait_for_selector(".topic-heading")
                    self.assertTrue(p.url.endswith("#topic=" + lesson_id))
                    if width <= 820 and not p.locator("#drawer-close").is_visible():
                        p.locator("#menu-toggle").click()
                    self.assertEqual(nav.locator("#shelf-stage,#book-prev,#book-next,.shelf-dots,#open-book,.shelf-hint").count(), 0)
                    self.assertEqual(nav.locator("[data-lesson-shelf]").count(), 1)
                    self.assertEqual(nav.locator("[aria-current=page][data-topic]").get_attribute("data-topic"), lesson_id)
                    self.assertTrue(nav.locator("#menu-bookmarks").is_visible())
                    nav.locator("[data-lesson-shelf]").press("Enter")
                    self.assertEqual(p.url.split("#", 1)[1].split("&", 1)[0], "pillar=" + pillar)
                    if width <= 820 and not p.locator("#drawer-close").is_visible():
                        p.locator("#menu-toggle").click()
                    self.assertEqual(nav.locator("[data-lesson-shelf]").count(), 0)

    def test_college_bookshelf_catalog_and_history(self):
        p = self.p
        p.goto(self.hub + "#pillar=academics")
        self.ready()
        p.locator("#home-shelf").press("Enter")
        shelf = p.locator("#bookshelf")
        self.assertEqual(shelf.locator("[data-program]").count(), 13)
        self.assertEqual(shelf.locator(".bs-soon:is(button,a),.bs-soon [data-topic]").count(), 0)
        self.assertTrue(shelf.locator('.bs-soon').first.is_visible())
        self.assertEqual(shelf.locator(".bs-mobile [data-topic]").get_attribute("data-topic"), "programming")
        self.assertEqual(shelf.locator(".bs-mobile .bs-kicker").inner_text().lower(), "featured lesson")
        expected = {t["id"] for t in json.loads((SITE / "study-hub/topics.json").read_bytes())
                    if t["pillar"] == "academics" and "college_broad" in t["contexts"]}
        def lesson_ids():
            return set(shelf.locator(".bs-item[data-topic]").evaluate_all("items=>items.map(b=>b.dataset.topic)"))
        found = lesson_ids()
        for code in ("BSIT", "BSIE", "BSECE", "BSIS", "BSCS", "BSCpE", "BSEE", "BSA", "BSMA",
                     "BSEntrep", "BECEd", "BSNEd"):
            with self.subTest(program=code):
                chip = shelf.locator(f'button[data-program="{code}"]')
                chip.click()
                self.assertEqual(chip.get_attribute("aria-pressed"), "true")
                self.assertTrue(shelf.locator(".bs-source a").is_visible())
                self.assertEqual(shelf.locator(".bs-item").count(), shelf.locator(".bs-item .bs-cover svg").count())
                self.assertTrue(shelf.locator(".bs-soon").count() > 0)
                self.assertIn("Coming Soon", shelf.locator(".bs-soon").first.inner_text())
                self.assertFalse(shelf.locator(".bs-soon[data-topic]").count())
                self.assertEqual("CHED" in shelf.locator(".bs-source a").inner_text(), code in ("BSCpE", "BSEE", "BSNEd"))
                found.update(lesson_ids())
        self.assertEqual(found, expected)
        shelf.locator('button[data-program="BSIT"]').click()
        shelf.locator('[data-bs-expand]').first.click()
        self.assertTrue(shelf.locator(".bs-expanded .bs-track").evaluate("e=>e.scrollWidth<=e.clientWidth+1"))
        shelf.locator('#bs-available').check()
        self.assertEqual(shelf.locator('.bs-soon').count(), 0)
        shelf.locator('.bs-item[data-topic="programming"]').click()
        p.wait_for_selector(".topic-heading")
        self.assertTrue(p.url.endswith("#topic=programming"))
        p.go_back()
        p.wait_for_selector('#bookshelf button[data-program="BSIT"][aria-pressed=true]')
        self.assertEqual(shelf.locator(".bs-mobile .bs-kicker").inner_text().lower(), "continue reading")
        p.reload()
        self.ready()
        self.assertEqual(shelf.locator(".bs-mobile progress").get_attribute("value"), "1")
        shelf.locator(".bs-mobile [data-bs-plan]").click()
        p.wait_for_selector('#sidebar[data-view=review]')
        self.assertGreaterEqual(p.locator('#sidebar').bounding_box()['y'], p.locator('#topbar').bounding_box()['height'])
        p.keyboard.press("Escape")
        p.locator('.bs-trail button').click()
        p.wait_for_selector('#home-shelf')

    def test_bookshelf_responsive_controls(self):
        p = self.p
        p.goto(self.hub + "#pillar=academics")
        self.ready()
        p.locator("#home-shelf").click()
        for width in (320, 390, 768, 820, 821, 1024, 1366, 1440):
            with self.subTest(width=width):
                p.set_viewport_size({"width":width, "height":800})
                wait_for_state(p, "mobile => document.querySelector('#sidebar').inert === mobile", arg=width <= 820)
                self.assertLessEqual(p.evaluate("document.documentElement.scrollWidth"), width)
                self.assertGreaterEqual(p.locator("#bookshelf").bounding_box()["y"],
                                        p.locator("#topbar").bounding_box()["height"])
                self.assertEqual(p.locator(".bs-mobile .bs-feature").is_visible(), width <= 820)
                self.assertTrue(p.locator('#bookshelf').evaluate("""s => [...s.querySelectorAll('button')]
                    .every(b => !b.offsetWidth || b.offsetHeight >= 44 && b.offsetWidth >= 44)"""))
        p.locator('.bs-filters [data-turn="1"]').click()
        wait_for_state(p, "document.querySelector('.bs-chips').scrollLeft > 0")
        p.locator('.bs-row [data-turn="1"]').first.click()
        wait_for_state(p, "document.querySelector('.bs-track').scrollLeft > 0")
        p.locator('.bs-row [data-browse="BSIE"]').click()
        self.assertTrue(p.locator('button[data-program="BSIE"]:focus').is_visible())
        p.locator("#bs-subject").select_option("Mathematics")
        p.wait_for_selector("#book-topic-list [data-topic]")
        p.locator("#back-shelf").click()
        p.wait_for_selector(".bs-side")
        p.locator(".bs-side [data-bs-plan]").click()
        p.wait_for_selector('#sidebar[data-view=review]')
        p.locator("#back-menu").press("Enter")
        p.wait_for_selector(".bs-side")
        p.locator("#drawer-close").click()
        self.assertTrue(p.locator(".bs-mobile .bs-feature").is_visible())

    def test_keyboard_focus_survives_menu_breakpoint_and_dialogs(self):
        p = self.p
        p.goto(self.hub + "#topic=math-functions")
        p.wait_for_selector(".topic-heading")
        for _ in range(2):
            p.locator("#menu-toggle").press("Enter")
            p.keyboard.press("Shift+Tab")
            self.assertTrue(p.evaluate("!!document.activeElement.closest('#sidebar')"))
            p.keyboard.press("Tab")
            self.assertEqual(p.evaluate("document.activeElement.id"),"drawer-close")
            p.keyboard.press("Escape")
            self.assertEqual(p.evaluate("document.activeElement.id"),"menu-toggle")
        p.set_viewport_size({"width":820,"height":800})
        p.locator("#menu-toggle").press("Enter")
        p.set_viewport_size({"width":821,"height":800})
        wait_for_state(p, "!document.querySelector('#main-content').inert")
        p.locator("#drawer-close").focus()
        p.set_viewport_size({"width":820,"height":800})
        wait_for_state(p, "document.querySelector('#sidebar').inert")
        self.assertEqual(p.evaluate("document.activeElement.id"),"menu-toggle")
        p.locator("#search-trigger").press("Enter")
        self.assertEqual(p.evaluate("document.activeElement.id"),"search-input")
        p.keyboard.press("Escape")
        self.assertEqual(p.evaluate("document.activeElement.id"),"search-trigger")
        self.assertTrue(p.url.endswith("#topic=math-functions"))

    def test_restart_keeps_conflicting_lessons(self):
        from tempfile import TemporaryDirectory
        with TemporaryDirectory() as directory:
            def start():
                return self.pw.chromium.launch_persistent_context(directory,
                    executable_path=os.environ.get("CHROME_BIN"),args=["--no-sandbox"],
                    reduced_motion="reduce")
            context = start()
            try:
                first, other = context.pages[0], context.new_page()
                for tab in (first, other):
                    tab.goto(self.hub)
                    tab.wait_for_selector(".minimal-landing")
                    tab.wait_for_selector("#reader[aria-busy=false]")
                first.evaluate("""()=>{navigator.locks.request('hallweng-progress',
                    ()=>new Promise(resolve=>window.unlock=resolve))}""")
                wait_for_state(first, "typeof window.unlock==='function'")
                for tab, lesson in ((first,"math-functions"),(other,"math-quadratics")):
                    tab.evaluate("id=>location.hash='topic='+id",lesson)
                    tab.wait_for_selector(".topic-heading")
                wait_until_true(first, """async()=> (await navigator.locks.query()).pending
                    .filter(lock=>lock.name==='hallweng-progress').length===2""")
                first.evaluate("unlock()")
                wait_for_state(first, "Object.keys(localStorage).some(k=>k.startsWith('p001_recovery_'))")
            finally:
                context.close()
            context = start()
            try:
                tab = context.pages[0]
                tab.goto(self.hub)
                tab.wait_for_selector("#save-warning")
                lessons = tab.evaluate("""Object.keys(localStorage).filter(k=>k==='p001_progress' ||
                    k.startsWith('p001_recovery_')).map(k=>JSON.parse(localStorage[k]).lastTopic)""")
                self.assertCountEqual(lessons,["math-functions","math-quadratics"])
            finally:
                context.close()

    def test_kiteporch_identity(self):
        p = self.p
        p.goto(self.home)
        self.assertIn("KitePorch", p.title())
        self.assertEqual(p.inner_text("header .brand"), "KitePorch")
        artwork = p.inner_html("header .brand svg")
        p.click(".primary")
        self.ready()
        self.assertIn("KitePorch", p.title())
        self.assertEqual(p.text_content("#home-btn .brand-name > span"), "KitePorch")
        self.assertEqual(p.inner_html("#home-btn svg"), artwork)
        self.assertEqual(p.inner_html("#loading-hw svg"), artwork)
        self.assertEqual(p.locator("#home-btn svg path").count(), 4)
        self.assertEqual(p.text_content("#about-title"), "HALLWENG")
        self.assertIn("Developed by HALLWENG.", p.text_content("#about-modal"))
        outside_credit = p.evaluate("""() => {
            const body = document.body.cloneNode(true);
            body.querySelector('#about-modal').remove();
            return body.textContent;
        }""")
        self.assertNotIn("HALLWENG", outside_credit)
        self.assertNotIn("About me", outside_credit)

    def test_brand_settles_before_main_home(self):
        p = self.p
        p.set_viewport_size({"width":1280, "height":800})
        p.emulate_media(reduced_motion="no-preference")
        p.goto(self.hub)
        self.ready()
        p.wait_for_selector("#loading-hw.hidden", state="attached")
        p.evaluate("document.fonts.ready")
        # Scrub the click rather than depending on the speed of the test machine.
        snapshot = p.locator("#home-btn").evaluate("""button => {
            const mark = button.querySelector('.brand-mark');
            const svg = mark.querySelector('svg');
            const width = () => mark.getBoundingClientRect().width;
            const initial = width(), artwork = svg.innerHTML;
            const motion = () => button.getAnimations({subtree:true}).filter(a => !(a instanceof CSSTransition));
            button.click();
            const effects = motion();
            button.click();
            const single = effects.length > 0 && motion().length === effects.length;
            for (const a of effects) { a.pause(); a.currentTime = 420; }
            const upright = Array.from(button.querySelector('.brand-name').children).every(line => {
                const style = getComputedStyle(line);
                const matrix = new DOMMatrix(style.transform);
                return matrix.b === 0 && matrix.c === 0 && matrix.e < 0 && style.clipPath !== 'none';
            });
            window.addEventListener('pagehide', () => {
                sessionStorage.setItem('settled', JSON.stringify(artwork === svg.innerHTML &&
                    width() === initial && motion().length === 0));
            }, {once:true});
            window.finishTurn = () => effects.forEach(a => a.play());
            return [single, upright, getComputedStyle(svg).transform !== 'none', width()/initial];
        }""")
        self.assertEqual(snapshot[:3], [True, True, True])
        self.assertAlmostEqual(snapshot[3], 1.12, places=3)
        self.assertEqual(p.url, self.hub)
        p.evaluate("finishTurn()")
        p.wait_for_url(self.home)
        self.assertEqual(p.evaluate("sessionStorage.getItem('settled')"), "true")

    def test_resume_after_return_and_reload(self):
        p = self.p
        p.set_viewport_size({"width":320,"height":700})
        p.goto(self.hub)
        self.ready()
        self.assertTrue(p.is_hidden("#home-actions"))
        for lesson in ("math-systems-linear", "business-intro-economics-scarcity-and-opportunity-cost"):
            p.goto(self.hub + "#topic=" + lesson)
            p.wait_for_selector(".topic-heading")
            wait_for_state(p, "id=>JSON.parse(localStorage.p001_checkpoint_v1||'null') && JSON.parse(localStorage.p001_progress).lastTopic===id", arg=lesson)
            p.click("#home-btn")
            p.wait_for_url(self.home)
            p.locator(".primary").press("Enter")
            p.wait_for_selector(".minimal-landing")
            p.reload()
            self.ready()
            resume = p.locator("#home-actions [data-resume]")
            self.assertTrue(resume.is_visible())
            self.assertEqual(resume.get_attribute("data-topic"), lesson)
            self.assertLessEqual(p.evaluate("document.documentElement.scrollWidth"), 320)
            resume.focus()
            p.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
            self.assertTrue(resume.evaluate("button=>document.activeElement===button"))
            resume.press("Enter")
            p.wait_for_selector(".topic-heading")
            self.assertTrue(p.url.endswith("#topic=" + lesson))

    def test_compare_terms_without_changing_scores(self):
        p = self.p
        p.set_viewport_size({"width":320,"height":780})
        for topic in ("math-functions", "business-intro-economics-scarcity-and-opportunity-cost"):
            p.goto(self.hub + "?comparison=" + topic + "#topic=" + topic)
            p.wait_for_selector(".topic-heading")
            p.select_option("#mobile-reader-mode", "flip")
            p.wait_for_selector("#flip-card")
            p.locator("#flip-next").press("Enter")
            term = p.inner_text("#flip-card strong")
            stored = p.evaluate("localStorage.p001_progress")
            p.locator(".compare-terms").press("Enter")
            pane = p.locator(".compare-workspace")
            self.assertEqual(pane.locator("h2").inner_text(), term)
            self.assertTrue(pane.locator("select").evaluate("e=>e===document.activeElement"))
            self.assertFalse(pane.locator("dd").first.is_visible())
            pane.locator("summary").press("Enter")
            self.assertEqual(pane.locator("dt").first.inner_text(), term)
            prev = pane.locator("dd").last.inner_text()
            self.assertTrue(prev)
            pane.locator("select").select_option(index=1)
            self.assertFalse(pane.locator("dd").last.is_visible())
            pane.locator("summary").press("Enter")
            self.assertNotEqual(prev, pane.locator("dd").last.inner_text())
            self.assertEqual(pane.locator("dt").last.inner_text(), pane.locator("option:checked").text_content())
            self.assertLessEqual(p.evaluate("document.documentElement.scrollWidth"), 320)
            pane.locator(".pillar-back").press("Enter")
            self.assertTrue(p.locator(".compare-terms").evaluate("e=>e===document.activeElement"))
            self.assertEqual(p.inner_text("#flip-card strong"), term)
            self.assertEqual(p.get_attribute("#flip-card","aria-pressed"), "false")
            self.assertEqual(p.evaluate("localStorage.p001_progress"), stored)
            p.locator("#flip-card").press("Space")
            self.assertTrue(p.is_visible("#flip-card .flip-back"))

    def test_optional_fee_explanation(self):
        p = self.p
        p.goto(self.hub + "#topic=math-functions")
        note = p.locator('#overview-section details[lang="fil"]')
        note.locator("> summary").press("Enter")
        self.assertTrue(note.locator("p").first.is_visible())
        self.assertFalse(note.locator("details p").is_visible())
        note.locator("details summary").press("Space")
        self.assertIn("₱11", note.locator("details p").inner_text())
        p.select_option("#mobile-reader-mode", "quick")
        self.assertFalse(note.is_visible())
        p.goto(self.hub + "#topic=math-quadratics")
        p.wait_for_selector(".topic-heading h1:has-text('Quadratic')")
        self.assertEqual(note.count(), 0)

    def test_print_and_book_share_the_same_companion(self):
        p = self.p
        p.goto(self.hub + "#topic=math-functions")
        p.click(".reader-more summary")
        p.click("#print-trigger")
        link = p.locator("#print-booklet-link")
        link.wait_for()
        expected = link.get_attribute("href")
        self.assertTrue(expected.endswith("/pdfs/math-functions.pdf"))
        self.assertEqual(link.inner_text(), "Download PDF · 6 pages · 76 kB")
        self.assertTrue(link.evaluate("a=>a.hasAttribute('download')"))
        self.ctx.set_offline(True)
        p.wait_for_selector("#network-status.offline")
        self.assertIsNone(link.get_attribute("href"))
        self.assertTrue(p.is_visible("#print-full") and p.is_visible("#print-sheet"))
        self.ctx.set_offline(False)
        link.wait_for()
        p.click("#print-close")
        p.select_option("#mobile-reader-mode","book")
        p.wait_for_selector("#booklet-link")
        self.assertEqual(p.get_attribute("#booklet-link","href"), expected)
        self.assertEqual(p.inner_text("#booklet-link"), link.inner_text())

    def test_book_offline_then_reconnect(self):
        p = self.p
        p.goto(self.hub + "#topic=math-functions")
        p.wait_for_selector(".topic-heading")
        p.select_option("#mobile-reader-mode","book")
        p.wait_for_selector("#booklet-link")
        self.ctx.set_offline(True)
        p.wait_for_selector("#network-status.offline")
        self.assertTrue(p.is_hidden("#booklet-link"))
        self.assertIsNone(p.get_attribute("#booklet-link","href"))
        self.assertIn("offline",p.inner_text("#book-status").lower())
        self.ctx.set_offline(False)
        p.wait_for_selector("#booklet-link")
        self.assertTrue(p.get_attribute("#booklet-link","href").endswith("math-functions.pdf"))

    def test_report_is_contextual_and_private(self):
        self.ctx.grant_permissions(["clipboard-write","clipboard-read"])
        p = self.p
        p.goto(self.hub + "?private=never-copy#topic=math-systems-linear")
        p.wait_for_selector(".topic-heading")
        p.click("[data-report-topic]")
        wait_until_true(p, "async()=> (await navigator.clipboard.readText()).includes('KitePorch')")
        report = p.evaluate("navigator.clipboard.readText()")
        for part in ("Systems of Linear Equations","Section","Issue","math-systems-linear",
                     "Lesson version",p.evaluate("document.documentElement.dataset.p001AppRelease")):
            self.assertIn(part,report)
        for part in ("never-copy","p001_","lastTopic","bestQuiz","bookmarks"):
            self.assertNotIn(part,report)

    def test_offline_scope_missing_lesson_reconnect_and_cache_repair(self):
        p = self.p
        p.goto(self.hub + "#topic=math-functions")
        p.wait_for_selector(".topic-heading")
        wait_for_state(p, "!!navigator.serviceWorker.controller")
        wait_until_true(p, """async()=> (await caches.keys()).some(k=>k.endsWith(':lessons')) &&
          (await caches.match('content/math/01-functions.md',{ignoreSearch:true}))!==undefined""")
        self.assertTrue(all(path.startswith(PREFIX + "study-hub/") for path in self.server.hits))
        self.assertFalse(any(path.endswith(".pdf") for path in self.server.hits))
        self.assertEqual(p.evaluate("navigator.serviceWorker.ready.then(r=>r.scope)"), self.hub)
        p.locator("#reader .bookmark-toggle:visible").first.click()
        wait_for_state(p, "localStorage.p001_bookmarks && JSON.parse(localStorage.p001_bookmarks).topics.includes('math-functions')")
        wait_for_state(p, "document.querySelector('#network-status').textContent.includes('Lesson saved offline')")
        self.ctx.set_offline(True)
        p.wait_for_selector("#offline-lessons")
        p.click("#offline-lessons summary")
        p.wait_for_selector("#offline-lessons [data-topic=math-functions]")
        self.assertEqual(p.locator("#offline-lessons [data-topic=math-quadratics]").count(),0)
        p.reload()
        p.wait_for_selector(".topic-heading")
        self.assertIn("Functions", p.title())
        self.assertTrue(p.evaluate("JSON.parse(localStorage.p001_bookmarks).topics.includes('math-functions')"))
        self.server.unavailable = PREFIX + "study-hub/content/math/02-quadratics.md"
        p.evaluate("location.hash='topic=math-quadratics'")
        p.wait_for_selector("#load-warning:not(.hidden)")
        # The failed lesson should never replace the current lesson or its URL.
        self.assertTrue(p.url.endswith("#topic=math-functions"))
        self.assertIn("Quadratic", p.inner_text("#load-warning"))
        # A browser may report online even when it cannot reach the server.
        p.wait_for_selector("#offline-lessons")
        if not p.locator("#offline-lessons").evaluate("el=>el.open"):
            p.click("#offline-lessons summary")
        p.wait_for_selector("#offline-lessons [data-topic=math-functions]")
        self.server.unavailable = None
        self.ctx.set_offline(False)
        p.click("#load-warning button")
        p.wait_for_selector("#offline-lessons",state="hidden")
        wait_for_state(p, "document.title.includes('Quadratic')")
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
        wait_for_state(p, "!!navigator.serviceWorker.controller")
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
        wait_for_state(p, "!!navigator.serviceWorker.controller && !!document.documentElement.dataset.later")
        wait_until_true(p, "async()=>!!await caches.match('content/math/01-functions.md',{ignoreSearch:true})")
        wait_for_state(p, "!!localStorage.p001_checkpoint_v1")
        before = p.evaluate("localStorage.p001_checkpoint_v1")
        # Seed old publisher labels in a second lesson, plus a tampered lesson.
        # The unchanged functions lesson still exercises regular cache reuse.
        p.evaluate("""async () => {
          const cache = await caches.open((await caches.keys()).find(n => n.endsWith(':lessons')));
          for (const slug of ['02-quadratics', '03-systems-linear']) {
            const path = 'content/math/' + slug + '.md';
            const current = await (await fetch(path)).text();
            const old = current.replaceAll('KitePorch','HALLWENG') + (slug.startsWith('03') ? 'tampered' : '');
            const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(old));
            const hash = [...new Uint8Array(bytes)].map(n => n.toString(16).padStart(2,'0')).join('');
            await cache.put(path+'?sha256='+hash, new Response(old));
          }
        }""")
        self.server.later = False
        p.evaluate("navigator.serviceWorker.ready.then(r=>r.update()).then(()=>true)")
        wait_until_true(p, "async()=>!!(await navigator.serviceWorker.ready).waiting")
        self.assertTrue(p.evaluate("!!document.documentElement.dataset.later"))
        # A tab outside the scope can observe activation without keeping the old worker alive.
        observer = self.ctx.new_page()
        observer.goto(self.home)
        p.close()
        wait_until_true(observer, """async()=> {
          const reg = await navigator.serviceWorker.getRegistration('./study-hub/');
          return reg && !reg.waiting && reg.active?.state==='activated' &&
            !(await caches.keys()).some(name=>name.includes(':shell:next-'));
        }""")
        self.assertEqual(observer.evaluate("localStorage.p001_checkpoint_v1"),before)
        cached = observer.evaluate("""async () => {
          const cache = await caches.open((await caches.keys()).find(n => n.endsWith(':lessons')));
          const read = slug => cache.match('./study-hub/content/math/'+slug+'.md',{ignoreSearch:true});
          const migrated = await read('02-quadratics');
          return [!!migrated && (await migrated.text()).includes('verified_by: KitePorch'),
                  !!await read('03-systems-linear')];
        }""")
        self.assertEqual(cached, [True, False])
        self.ctx.set_offline(True)
        observer.goto(self.hub + "#topic=math-functions")
        observer.wait_for_selector(".topic-heading")
        self.assertFalse(observer.evaluate("!!document.documentElement.dataset.later"))
        self.assertIn("Functions", observer.title())

    def test_dark_book_surface_and_long_review_formulas(self):
        p = self.p
        p.emulate_media(color_scheme="dark")
        p.set_viewport_size({"width":320,"height":700})
        p.goto(self.hub + "#topic=programming")
        p.wait_for_selector("#notes-section")
        self.assertEqual(p.get_attribute("html", "data-theme"), "dark")
        p.select_option("#mobile-reader-mode", "book")
        p.wait_for_selector(".book-surface .eyebrow")
        self.assertEqual(p.locator(".book-surface").evaluate("e=>getComputedStyle(e).backgroundColor"),
                         p.locator(".topbar").evaluate("e=>getComputedStyle(e).backgroundColor"))
        p.select_option("#mobile-reader-mode", "full")
        p.click("#menu-toggle")
        p.click("#menu-review")
        p.click("#start-cram")
        p.wait_for_selector(".cram-reference")
        # Even a long token must fit without a non-focusable horizontal scrollbar.
        widths = p.locator(".cram-reference").first.evaluate("""el => {
          const sample = document.createElement('div');
          sample.className = 'cram-formula';
          const code = document.createElement('code');
          code.textContent = 'x'.repeat(120);
          sample.append(code);
          el.append(sample);
          return [code.scrollWidth, code.clientWidth];
        }""")
        self.assertGreater(widths[1], 0)
        self.assertEqual(*widths)

    def test_programming_trace_is_keyboard_readable(self):
        p = self.p
        p.goto(self.hub + '#topic=programming')
        p.wait_for_selector('#notes-section pre code')
        p.set_viewport_size({"width":320,"height":700})
        p.locator('[data-section=notes-section]').press('Enter')
        p.keyboard.press('Tab')
        self.assertTrue(p.locator('#notes-section pre').evaluate("e=>e===document.activeElement"))
        self.assertIn("while (i < length)", p.locator('#notes-section pre code').inner_text())
        p.keyboard.press('Tab')
        self.assertTrue(p.locator('#notes-section .table-scroll').evaluate("e=>e===document.activeElement"))
        table = p.locator('#notes-section table')
        self.assertEqual(table.get_by_role("columnheader").all_inner_texts(), ["State", "Next index", "Total"])
        self.assertEqual(table.locator('tbody tr').last.locator('td').all_inner_texts(), ['Add 9','3','20'])
        self.assertLessEqual(p.evaluate('document.documentElement.scrollWidth'), 320)
        pill = p.locator('#notes-section .recall-pill')
        pill.press('Enter')
        self.assertEqual(pill.get_attribute('aria-expanded'), 'true')

    def test_creator_credit_is_text_only(self):
        p = self.p
        photo = PREFIX + "study-hub/assets/jerwin-hallasgo.webp"
        for setting in ("true", "false"):
            p.goto(self.hub + "#view=trust")
            p.evaluate("v => localStorage.p001_low_data=v", setting)
            p.reload()
            p.locator(".trust-page").get_by_role("button", name="About us", exact=True).click()
            p.wait_for_selector("#about-modal[open]")
            self.assertIn("Creator of KitePorch", p.inner_text("#about-modal"))
            self.assertEqual(p.locator("#about-modal img").count(), 0)
            self.assertNotIn(photo, self.server.hits)
            p.keyboard.press("Escape")

    def test_library_and_public_compatibility_paths(self):
        catalog = json.loads((SITE / "study-hub/topics.json").read_bytes())
        for topic in catalog:
            for field in ("path", "pdf"):
                rel = topic[field]
                self.assertEqual((SITE/rel).read_bytes(), (SITE/"study-hub"/rel).read_bytes())
        for path in ["pdfs/math-functions.pdf","content/skills/math/01-functions.md","content/bsie/programming.md","topics.json"]:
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
