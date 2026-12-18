"""Wait for a boolean result from trusted asynchronous browser test code."""


def wait_until_true(page, predicate, timeout=9000):
    # Playwright 1.62 can return a handle to false on the first call when
    # wait_for_function sees a Promise. Await each check before polling again.
    ok = page.evaluate("""async timeout => {
        const check = (""" + predicate + """);
        let timer, expired = false;
        const deadline = new Promise(resolve => {
            timer = setTimeout(() => { expired = true; resolve(false); }, timeout);
        });
        async function poll() {
            while (!expired) {
                if ((await check()) === true) return true;
                await new Promise(resolve => setTimeout(resolve, 30));
            }
            return false;
        }
        try { return await Promise.race([poll(), deadline]); }
        finally { clearTimeout(timer); }
    }""", timeout)
    if ok is not True:
        raise AssertionError(f"Browser condition did not become true within {timeout} ms: {predicate}")


def wait_for_state(page, expression, *, arg=None, timeout=9000):
    """Poll trusted test expressions through the driver without requiring page eval."""
    import json
    # Some browser versions implement wait_for_function using a string eval.
    # Keep script policy enforced in every context, including recovery tests.
    predicate = """async () => {
        const state = (""" + expression + """);
        return Boolean(await (typeof state === 'function' ? state(""" + json.dumps(arg) + """) : state));
    }"""
    wait_until_true(page, predicate, timeout)
