"""Run with PAGES_DIR pointing to a staged site and CHROME_BIN set to Chromium."""
from contextlib import contextmanager
from statistics import median
import json
import os
import threading

from playwright.sync_api import sync_playwright
from site_test import PREFIX, Pages, ThreadingHTTPServer


@contextmanager
def preview():
    with ThreadingHTTPServer(("127.0.0.1", 0), Pages) as server:
        server.hits = []
        server.later = server.broken = False
        threading.Thread(target=server.serve_forever, daemon=True).start()
        try:
            yield f"http://127.0.0.1:{server.server_port}{PREFIX}"
        finally:
            server.shutdown()


def sample(browser, url, selector, control):
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True,
                              reduced_motion="reduce", service_workers="block")
    try:
        page = ctx.new_page()
        cdp = ctx.new_cdp_session(page)
        cdp.send("Emulation.setCPUThrottlingRate", {"rate": 4})
        cdp.send("Network.enable")
        cdp.send("Network.emulateNetworkConditions", {
            "offline": False, "latency": 80, "downloadThroughput": 500000,
            "uploadThroughput": 200000,
        })
        page.add_init_script("""window.sample = {lcp: 0, shifts: 0, action: 0};
          for (const type of ['largest-contentful-paint','layout-shift','event']) {
            new PerformanceObserver(list => {
              for (const e of list.getEntries()) {
                if (type === 'layout-shift' && !e.hadRecentInput) sample.shifts += e.value;
                if (type === 'largest-contentful-paint') sample.lcp = e.startTime;
                if (type === 'event' && e.interactionId) sample.action = Math.max(sample.action, e.duration);
              }
            }).observe({type, buffered:true, durationThreshold:16});
          }""")
        page.goto(url)
        page.wait_for_selector(selector)
        ready_ms = page.evaluate("performance.now()")
        page.evaluate("document.fonts.ready")
        page.wait_for_timeout(650)  # fixed paint observation window, after the ready check
        result = page.evaluate("""() => {
          const entries = [...performance.getEntriesByType('resource'), ...performance.getEntriesByType('navigation')]
            .filter(e => e.name.startsWith(location.origin + '/'));
          return {lcp:sample.lcp, shifts:sample.shifts,
            fcp:performance.getEntriesByName('first-contentful-paint')[0].startTime,
            requests:entries.length, bytes:entries.reduce((sum,e) => sum+e.encodedBodySize,0)};
        }""")
        result["ready_ms"] = ready_ms
        page.locator(control).first.click()
        page.wait_for_timeout(300)
        # One synthetic action is an event timing sample, never a field INP.
        result["action"] = page.evaluate("sample.action")
        return result
    finally:
        ctx.close()


if __name__ == "__main__":
    routes = [
        ("", ".primary", ".links [data-about]"),
        ("study-hub/", "#reader[aria-busy=false] h1", "#search-trigger"),
        ("study-hub/#topic=production-planning", "#reader[aria-busy=false] #notes-section", "#theme-toggle"),
    ]
    with preview() as base, sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROME_BIN"), args=["--disable-gpu"])
        print("Synthetic Chromium, 4x CPU slowdown, 80 ms latency, 500000 bytes/s down", browser.version, flush=True)
        for path, target, control in routes:
            runs = [sample(browser, base + path, target, control) for _ in range(5)]
            medians = {key:median(r[key] for r in runs) for key in runs[0]}
            print(json.dumps({"page":path, "median":medians, "samples":runs}), flush=True)
        browser.close()
