# Reusable pharmacology concept-pack prompt

Copy the prompt below into the agent. Replace the week, topic ID, topic description, and source list with the chosen concept. If the agent cannot access a source, it must flag the gap rather than guess. Codex can generate a matching starter JSON with `scripts/pharm_pack.py`.

---

You are preparing an **original draft content pack** for Project Green Light, a nursing study site. Work only on the specified concept; do not modify or publish the website. Return valid JSON in the format below, followed by a brief list of gaps or conflicts.

- Course: `pharmacology`
- Week: `2`
- Topic ID: `pharm-w02-culture-beliefs`
- Topic: culture, religion, and individual medication beliefs.
- Use the source material I provide or publicly accessible sources that I specifically authorize. For every claim give an exact page, slide, section or primary-source URL. If you cannot access a source, state that you cannot access it and do not invent its contents.
- Create only the resources that genuinely help this topic: a short study guide, mnemonic, quick tip, original practice question with rationale, or a visual brief. Do not force every resource type. A video proposal must state what you actually reviewed and whether embedding is tested.
- Use plain, concise text and no HTML. Prefer short explanations with enough depth to understand the concept. Avoid stereotypes; ask about individual preferences. Distinguish the assigned course material from any authorized supplement.
- For medication-critical claims, flag uncertainty, discrepancies and dated information; do not invent patient-specific doses or claim clinician sign-off. For questions, give original wording and explain correct and incorrect choices. Do not reproduce proprietary ATI, CoursePoint or Quizlet questions.
- Do not include private patient information, copied instructor pages, passwords or private file URLs. If private course materials are not accessible, list the gap and return only what you can support.

Return one JSON object. The example is a structure guide; replace the example text and source with your own source-backed work. The `topicId` must stay exactly as specified. Use `reviewStatus: "draft"` for every item.

```json
{
  "schemaVersion": "1.0",
  "courseId": "pharmacology",
  "week": 2,
  "sources": [
    {
      "id": "source-1",
      "title": "Source title",
      "locator": "Exact slide, page, or section",
      "access": "private-course",
      "rights": "unknown"
    }
  ],
  "items": [
    {
      "id": "unique-topic-item",
      "topicId": "pharm-w02-culture-beliefs",
      "kind": "quick-tip",
      "title": "Short title",
      "body": "Original source-backed text, with its limitations.",
      "sourceIds": ["source-1"],
      "reviewStatus": "draft"
    }
  ]
}
```

Allowed kinds: `study-guide`, `mnemonic`, `quick-tip`, `practice-question`, `visual`, `video`. A practice question also needs `question`, `choices` (an array of 2–6 text choices), `answerIndex` (zero-based) and `rationale`. A visual also needs `altText` and should state its exact labels in `body`. A video also needs its public YouTube or TikTok `url`. For public sources use `access: "public"`, add an HTTPS `url`, and use the appropriate `rights` value: `unknown`, `permitted`, or `link-only`. Every item needs at least one declared source ID. Use precise source locators, not just a whole textbook or website.

Do not claim the pack is approved. The site team will validate structure, check source accuracy and rights, review clinical claims, and decide what to integrate.
