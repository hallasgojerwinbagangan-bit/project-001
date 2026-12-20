# KitePorch · Industrial Engineering

A free, static study site for phones and desktop browsers. Try the sample print order, then open [Study Hub](study-hub/) to search or browse the library. No account, server application, installation or payment is required.

## Where to start

- The homepage at `/project-001/` uses only its own HTML, CSS, JavaScript, icons and local fonts. The print order is a sample. It never places an order or stores a result.
- Open `/project-001/study-hub/` directly or add it to your home screen. A shortcut to the old bare project address opens the new homepage. A link with a lesson, study pack, area or information fragment opens Study Hub when scripting is available.
- [Browse all 38 printable lessons](booklets.html) without JavaScript. Interactive tools and local progress require scripting.
- See the [production review](https://github.com/hallasgojerwinbagangan-bit/project-001/blob/main/PRODUCTION_REVIEW.md), [research ledger](https://github.com/hallasgojerwinbagangan-bit/project-001/blob/main/RESEARCH_LEDGER.md) and [earlier test record](VERIFICATION.md).
- Edit lessons and PDFs only in `study-hub/`. After approved catalog or lesson changes, regenerate the directory with `python -B tools/booklet_index.py`, update integrity data with `python -B tools/seal_assets.py` after checking the catalog hashes, and review the results of `python -B tools/release.py --sync-legacy`. Check that the published copies match the canonical lesson files.

## Reading depth and limits

All 38 lessons have printable PDFs. The length check flags 27 below 1,500 words. Length alone does not measure learning.

See [the per-lesson audit](study-hub/LESSON-AUDIT.csv), [assessment audit](https://github.com/hallasgojerwinbagangan-bit/project-001/blob/main/tools/curriculum-audit.csv), [release evidence](VERIFICATION.md) and [the curriculum map](CURRICULUM.md). No assessment completion constitutes a credential or an official exam prediction.

## Test and release

The [release checklist](VERIFICATION.md) covers verification, publishing source, mobile measurement and recovery. The [curriculum guide](CURRICULUM.md) describes academic review and the ten-student usability pilot. Older research and release records describe earlier versions of the site.

On the published site, open the shelf, choose Production Planning and reload. Check the lesson, quiz and PDF. On Wi-Fi, add `?qa=1` to the Study Hub address and run **Pilot QA → Check library** to check all 38 lessons.

Local preview from this directory uses `python -m http.server 8000 --bind 127.0.0.1` and http://127.0.0.1:8000/. Use HTTPS for remote phones. Opening index.html directly from the file manager will not run the fetch and integrity workflow. Both pinned JavaScript libraries load from the site’s vendor directory.

## Student guide

- Open a topic and choose **Flip Cards**. Choose **Compare two terms**, select a second term and try giving an example of each. **Check both definitions** shows the answers. **Back to card** returns to your place. Comparing terms leaves your score and review plan untouched.
- In **Functions and Their Graphs**, the first Medium and Hard rounds mix problems. For a number-only response, leave off units and enter the sign when needed. A format warning lets you fix the response before grading.

- Choose **About us** in the menu for the creator credit or **Trust Charter** for privacy and accessibility. Both paths use the same text-only About us dialog.
- The Bookshelf opens directly. Choose a topic or search by name. Use the menu on a phone to see bookmarks and review tools.
- Choose Full Reader, Quick Review, Flip Cards, Cram Mode or Book. On a phone, use the Reader mode selector and More tools. Reloading a lesson keeps its link open. Book offers a printable companion after a header check. If a server fails to respond, use Retry booklet. A PDF can also be opened directly from the pdfs folder without running the site.
- Search lists matching lessons first, followed by commands with separate counts. Use the top search box, Ctrl/Cmd+K or slash. Try “takt”, “ppc”, “exam”, “review plan”, “study summary” or “restore”. Commands that require an open topic appear inside the reader.
- Review Plan separates missed quiz questions from other attempts pending mastery. Due today includes overdue items and can overlap either count. The Study Hub landing page offers a shortcut to due work on this device. A mixed timed drill has six questions and no score penalty. Complete any pending diagnosis before leaving a batch if you want the level to unlock.
- Open Progress tools in the menu to export progress before leaving a shared device. Review the import summary before confirming replacement. Restore in the same menu swaps back to the previous snapshot. If a second tab has unsaved changes, copy its separate session code before choosing which version to use. The Trust Charter offers a confirmed local data reset.
- A study pack is a selection of topics. Create a code in the study summary and open it through the menu. Score sharing is optional. A pack does not import scores. Use Share to pass a public link through the device share sheet or copy it into Messenger, Viber or Discord.
- Quiz settings opens the difficulty and level controls on phones. Try again practices an error without changing the first result, promotion or schedule.

## Scope

The [removal log](REMOVED.md) records the scope change. The shelf contains 23 IE topics plus five lessons each in mathematics, statistics and probability, and physics.

The [starter quiz quality standard](ASSESSMENT-QUALITY.md) documents the original pilots.

Consult CURRICULUM.md for scope, VERIFICATION.md for tested behavior, COVERAGE.csv for counts, CONTENT-ADAPTER.md for editing and ARCHITECTURE.md for design decisions and risks. Review LICENSING.md before redistributing the material.

## Loading and recovery

Open Study Hub online first. When the browser supports offline storage and has space, it saves the Hub and lessons you open. The homepage, PDFs and unopened lessons still need a connection. Reconnect and choose **Retry lesson** if a lesson is unavailable. Close older Hub tabs when a new release is ready.

If two saved versions differ, close older tabs, compare the scores and bookmarks, and copy both progress codes before choosing. The other version remains available separately. If this browser refuses storage, export before closing the tab.

If a file fails validation, reconnect and use Reload website files. Keep browser data intact. If the warning persists, save the file name and the page address for the maintainer. Open **Found a mistake?** under a lesson. Describe the issue, then copy the report or choose a recipient in the device share menu when available. During the pilot, send it to the person who invited you. KitePorch has no public support inbox yet.

Keep an export somewhere private. A downloaded recovery file can contain raw records that need repair before importing. A browser reset, storage eviction or a lost phone can remove local work. The site has no remote recovery service. Study packs select lessons. They cannot transfer a grade to another browser.

## Deployment address and privacy

Shared links use the current browsing address, which can include a hosting account name. Booklets carry a stable topic reference and license. Older downloads and Git history can retain earlier attribution and links.

Progress codes are readable Base64, not secrets. The site host can see routine requests. The app has no identity fields, ad integration or remote progress service. Local browser storage can be cleared by browser policy. Keep a separate backup.
