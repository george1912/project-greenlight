# Pharmacology: prompts for Muse and Grok

These are copy-and-paste assignments, not an automatic connection. Open each service, start a new conversation, paste the relevant prompt, and return the files or links it produces to Codex for review and integration. They can work in parallel once you start them, but they do not monitor the site or run in the background unless their own service explicitly supports that. Use the public course link below; share private course slides, handouts, questions, or personal data only if you decide to share them with that service.

The site: https://george1912.github.io/project-greenlight/#/pharm

## Muse: visuals and mnemonics

Paste this prompt; select a batch from the list below and replace the bracketed text:

```text
You are creating original visual study aids for Project Green Light's nursing pharmacology course. Review the relevant public pages starting at https://george1912.github.io/project-greenlight/#/pharm. Work only on this batch: [PASTE ONE BATCH AND ITS CONCEPT IDs].

Create up to one helpful, uncluttered visual and one original mnemonic per concept when appropriate; skip concepts where a meaningful aid would be forced. Match each item to its exact concept ID and week. Make the visuals readable on a phone: short labels, strong contrast, clear visual hierarchy, and enough blank space. Supply accessible alt text and the full exact text of each label separately. Do not include identifiable patients, logos, or copyrighted characters. Do not copy existing site mnemonics; flag possible overlap.

Use the site's material as the course source. Separate any independently researched supplement and provide a reliable current source and exact claim for it. Cite the page and heading for every clinical claim, and identify uncertain or absent information instead of inventing it. Do not invent drug doses, administration steps, contraindications, safety claims, or treatment recommendations. A visual is a draft, not clinical guidance. Do not infer that an introductory course map covers every objective.

For each item return: week, exact concept ID, title, type (visual or mnemonic), the source page and section for each claim, visual file or share link if applicable, exact label text, alt text, mnemonic and what each part means, limitations, and any clinical or rights issues. Use original or explicitly licensed artwork; state provenance and permission. Do not create practice questions copied from ATI, Quizlet, or other proprietary material. Provide a compact index plus downloadable files. Mark everything DRAFT for a qualified clinical reviewer.
```

## Grok: find relevant videos

Paste this prompt with one batch substituted:

```text
Find candidate YouTube and TikTok videos for Project Green Light's nursing pharmacology course. Start with https://george1912.github.io/project-greenlight/#/pharm and work only on: [PASTE ONE BATCH AND ITS CONCEPT IDs]. Treat the site's notes as course context and the videos as optional external supplements, not assigned course material.

Find up to 2 high-value candidates per concept, prioritizing clear nursing instruction, concise explanations, credible creators, and up-to-date medication safety. Fewer is fine; report gaps. Do not scrape or copy ATI, Quizlet, or proprietary question banks, and do not bypass access or embedding restrictions. Avoid repetitive videos or any that contain unsupported, outdated, or unsafe medication claims.

Return a table with the exact week and concept ID, video title, creator, direct original YouTube or TikTok URL, length, publication date if visible, exact match to the concept, what you actually watched or otherwise verified, relevant timestamps and key claims, observed availability and whether embedding is permitted if checked, limitations/conflicts, and date checked. Clearly distinguish actually watched/transcript-checked from title-only discovery; never invent timestamps or imply you reviewed content you could not access. Include current authoritative references for medication-critical claims and flag any conflict with the course notes. Mark all candidates UNREVIEWED until Project Green Light checks them. Prefer creator links; do not download or rehost videos.

Give a short ranked shortlist and explain exclusions or gaps. Return the table as CSV or a shareable document as well as in chat.
```

## Suggested independent batches

Use these exact IDs so the results can be matched to the right place. Assign different batches to separate conversations if desired. Week 14 is a holiday in the historical schedule; Weeks 15–16 are review periods.

1. **Foundations, Weeks 1–2:** `pharm-w01-nurse-role`, `pharm-w01-drug-names`, `pharm-w01-adme`, `pharm-w01-drug-effects`, `pharm-w01-medication-safety`, `pharm-w01-routes-calculations`, `pharm-w02-pediatrics`, `pharm-w02-adults-aging`, `pharm-w02-culture-beliefs`, `pharm-w02-measurements`, `pharm-w02-dose-methods`.
2. **Cardiovascular and blood, Weeks 3–4:** `pharm-w03-hypertension`, `pharm-w03-dysrhythmias`, `pharm-w03-angina`, `pharm-w03-shock`, `pharm-w03-heart-failure`, `pharm-w03-oral-calculations`, `pharm-w04-hemostasis`, `pharm-w04-anticoagulation`, `pharm-w04-antiplatelets`, `pharm-w04-dyslipidemia`, `pharm-w04-blood-cell-production`.
3. **Respiratory, renal and administration, Weeks 5–6:** `pharm-w05-airway-symptoms`, `pharm-w05-histamine`, `pharm-w05-bronchodilation`, `pharm-w05-anti-inflammatory`, `pharm-w05-equipment`, `pharm-w05-parenteral-math`, `pharm-w06-renal-function`, `pharm-w06-diuretics`, `pharm-w06-fluid-electrolytes`, `pharm-w06-iv-administration`, `pharm-w06-reconstitution`.
4. **Gastrointestinal and endocrine, Weeks 7–8:** `pharm-w07-acid-peptic`, `pharm-w07-antiemetics`, `pharm-w07-constipation`, `pharm-w07-diarrhea`, `pharm-w07-intake-output`, `pharm-w08-diabetes`, `pharm-w08-insulin`, `pharm-w08-thyroid`, `pharm-w08-pituitary`, `pharm-w08-calcium-regulation`, `pharm-w08-adrenal`.
5. **Infection, pain and nervous system, Weeks 9–10:** `pharm-w09-infection-principles`, `pharm-w09-antibacterials`, `pharm-w09-other-infections`, `pharm-w09-pain-inflammation`, `pharm-w09-immunity`, `pharm-w09-oral-calculations`, `pharm-w10-nervous-system`, `pharm-w10-cholinergic`, `pharm-w10-anticholinergic`, `pharm-w10-opioids`, `pharm-w10-local-anesthesia`, `pharm-w10-general-anesthesia`, `pharm-w10-headache`.
6. **Neurologic, mental health, sensory and reproductive, Weeks 11–13:** `pharm-w11-seizures-muscles`, `pharm-w11-anxiety-insomnia`, `pharm-w11-depression-mood`, `pharm-w11-psychosis`, `pharm-w11-adhd-narcolepsy`, `pharm-w11-substance-use`, `pharm-w12-eye`, `pharm-w12-ear`, `pharm-w12-skin`, `pharm-w12-eye-ear-administration`, `pharm-w13-contraception`, `pharm-w13-sti`, `pharm-w13-fertility`, `pharm-w13-gynecologic`, `pharm-w13-male-reproductive`.
7. **Review, Weeks 15–16:** `pharm-w15-course-review`, `pharm-w15-dose-review`, `pharm-w16-final-review`.

## Bring the results back

Give Codex the exported files, links, or a ZIP and say which batch they cover. Codex can check the claims and permissions, compare with existing material, map each item to its concept ID, and prepare a preview. See [pharmacology content packs](pharmacology-content-packs.md) for the optional structured handoff and validator. A valid pack or a working video link is not itself clinical, copyright, or content approval.
