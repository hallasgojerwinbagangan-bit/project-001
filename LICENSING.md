# Project 001 — Content Licensing Policy
Version 0.1 · Effective 2026-12-14

1. Original Project 001 material is credited to KitePorch (formerly HALLWENG) and licensed under
   [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
   Retain the license notice and identify adaptations. Third-party credits
   appear in the lesson sources. Local dependencies carry their own notices
   in the study-hub/vendor directory.

2. Third-party content may be included only if it is public
   domain, CC0, CC BY, or CC BY-SA, and must carry attribution
   in the `sources` field of the topic file.

3. No content may be copied from commercial textbooks, review
   centers, paid platforms, or instructor-provided materials
   without explicit written permission.

4. All figures and diagrams must be original or openly licensed,
   with attribution recorded.

5. Every topic file must record `last_verified` and `verified_by`.

6. Content of unclear licensing status is removed until the
   question is resolved. Unclear is not the same as okay.

## Imprint assets

The homepage uses locally hosted Manrope, Space Grotesk and Newsreader Italic under the SIL Open Font License 1.1. The fonts directory contains the three notices. The folded kite vector, landscape and interface line icons were drawn for this project. Trademark clearance remains open.

## Study Hub lettering

Study Hub carries the same three OFL notices and the complete homepage Manrope file in its own fonts directory. Its Space Grotesk and Newsreader files are modified subsets for the wordmark and the italic question. The original font files remain in the root fonts directory. To regenerate with FontTools and Brotli from the repository root, use the following commands and review the subset checksums in `tools/release.py`.

```sh
pyftsubset fonts/spacegrotesk.woff2 --text='KitePorch THE STUDY SPACE' --flavor=woff2 --output-file=study-hub/fonts/spacegrotesk.woff2
pyftsubset fonts/italic.woff2 --text='study?' --flavor=woff2 --output-file=study-hub/fonts/italic.woff2
```
