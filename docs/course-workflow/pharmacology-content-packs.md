# Pharmacology content packs

The site's course foundation assigns a stable ID to each mapped study concept. These are **study groupings**, not a verified complete list of formal learning objectives. Each concept has space for a study guide, mnemonic, quick tip, practice question, visual and video. An empty slot means no approved resource has been linked to that concept; it does not claim that no related material exists elsewhere on the site. The page shows a compact map, not a wall of empty cards.

## How to hand work to another agent

1. Choose a week and concept from the site's study map. List the IDs and slot status with `python3 scripts/pharm_pack.py topics --week 2 --gaps`.
2. Create a starter handoff with `python3 scripts/pharm_pack.py template --week 2 --topic pharm-w02-culture-beliefs > /private/tmp/pharm-pack.json`.
3. Provide the agent the public page, the selected ID, your permitted source material and the field rules below. Share private course materials only if you choose to share them with that service. Ask for original material that addresses the selected topic. Do not ask it to copy or scrape ATI, CoursePoint or other proprietary questions.
4. Save the returned JSON locally and run `python3 scripts/pharm_pack.py validate /path/to/returned-pack.json`.
5. Preview the proposed additions with `python3 scripts/pharm_pack.py preview /path/to/returned-pack.json`, then bring the pack back to Codex. A coordinator checks the claims against the cited source pages, separates course material from supplements, reviews clinical currency and safety, considers rights, reconciles duplicates and integrates approved material into its existing page. A qualified instructor/pharmacist should review medication-critical content. Publication requires authorization in context.

The tool validates structure only. It does not read source PDFs, check factual accuracy, determine rights, approve medical content, inspect linked videos, write site files or publish. Its template is intentionally incomplete and will not pass validation until edited. A passing pack remains a **draft**.

## Pack structure

A pack is a UTF-8 JSON object, at most 1 MB, with `schemaVersion` (`1.0`), `courseId` (`pharmacology`), integer `week`, a `sources` array and an `items` array. One pack targets one week; its items can target multiple concepts from that week. Use unique lowercase, hyphenated IDs.

Each source has `id`, `title`, an exact `locator` such as `slide 12` or `page 4`, `access` (`private-course` or `public`) and `rights` (`unknown`, `permitted` or `link-only`). A public source may include an HTTPS `url`; omit private URLs and sensitive paths. Record source details as metadata, not copied pages.

Each item has `id`, `topicId`, `kind`, `title`, `body`, `sourceIds` and `reviewStatus` (`draft`). `sourceIds` must identify declared sources. Kinds: `study-guide`, `mnemonic`, `quick-tip`, `practice-question`, `visual`, `video`. Write plain text, not HTML. Give enough source references to verify every claim; a single broad reference to an entire deck is insufficient for factual study content.

Additional fields by kind:

- `practice-question`: `question`, `choices` (2–6 plain-text options), zero-based `answerIndex`, and `rationale`. Explain why the answer is correct and address important distractors. Questions must be original or individually cleared for use.
- `visual`: `altText` plus a clear description of the exact labels in `body`; clinical labels need verification.
- `video`: `url` on YouTube or TikTok. Include in `body` what was actually reviewed, relevant timestamps, availability, embed status, conflicts and limitations. A working link or an oEmbed response alone is not a content review.
- `mnemonic`: give the phrase, what each part means and its limitations. Do not replace an existing mnemonic without a separate review.

The validator rejects unknown fields, mismatched week/topic IDs, duplicate IDs, missing source links, malformed questions, HTML, unsafe source URLs and overlarge packs. It does not execute returned code or automatically apply suggested changes. Keep completed packs and source crosswalks in the ignored `private-materials/` directory until rights and publication status are resolved.
