# German Learning App

A mobile-first German-learning app designed around practical conversation, CEFR-aligned progression and durable recall.

> **Current version: 0.14.0 — Installable PWA**
>
> The app now has 33 A1 lessons across all eight A1 modules, with shared vocabulary records, multiple-choice recognition, hint-assisted recall, selectable sentence construction and manual progress backup/restore (in a secondary Data & Backup panel), expandable lessons with independent section practice, a clickable file-version panel, four-section bottom navigation (Learn, Review, Progress and More), a next-incomplete-lesson focus, and a scheduled review queue that brings encountered vocabulary back for self-assessed recall. Version 0.7.2 made the schedule visible: Review and Progress show upcoming counts, and an expandable date-by-date list shows each word and its next scheduled review time. The review queue includes every due word and can be stopped at any point; unattempted words remain due. Recall outcomes schedule the next review while recognition remains separate. The 0.10.0 quality release audited the 33-lesson A1 course and consolidated duplicate vocabulary while preserving progress. Version 0.11.0 added eight dedicated A1 grammar checkpoints, introduced progressively after related lessons. Version 0.11.1 moved Continue Learning above the grammar overview and completed missing pronunciation guides across the existing vocabulary set. Each checkpoint explains concepts with worked examples and includes a short understanding check. Grammar progress is tracked separately and included in backups. Mistake Review now records vocabulary and grammar errors separately from normal spaced repetition, schedules targeted retries and graduates persistent improvements while retaining their history. Version 0.13.0 adds illustrated Picture Recall for concrete A1 vocabulary: retrieve German aloud from a visual prompt, reveal the answer and self-assess. It has separate progress and review scheduling, and uncertain responses also feed Mistake Review. The first visual set uses emoji-style pictograms rather than photographs; speech recognition and objective pronunciation scoring are not included. Version 0.14.0 makes the app installable as a Progressive Web App, adds an offline app shell and course-data cache, an online/offline indicator, and automatic service-worker update activation with a single page refresh. Progress remains local to the browser/device. Listening/audio remains planned; structured conversation-partner practice is designed but not yet implemented. It remains an early prototype.

## Learning goal

Build practical conversational German from beginner level towards **CEFR B1**, with **A2** as the first major milestone. The course prioritises understanding and participating in everyday conversations over exam preparation or written exercises.

## Principles

- CEFR-aligned outcomes, informed by Goethe-Institut resources.
- Conversation-first: listening, comprehension, speaking practice and useful interaction.
- Explain grammar so learners can construct original sentences.
- Teach useful vocabulary in context and reuse the same records across exercise types.
- Mix recognition with unaided recall; self-assessment is explicit where speech recognition is unavailable.
- Mobile-first, short sessions and touch-friendly controls.
- No streak pressure, guilt or punishment for taking breaks.
- Single-user, local-first application. No accounts or multi-user system planned.

## Current features

| Feature | Status |
|---|---|
| Mobile-first app shell | Implemented |
| Installable Progressive Web App with offline app shell and automatic update handling | Implemented (v0.14.0; requires first online load) |
| A1 First Contact lesson | Implemented |
| A1 About Me lesson | Implemented |
| A1 Where I'm From lesson | Implemented |
| A1 People and Family lesson | Implemented |
| A1 Numbers and Days lesson | Implemented |
| A1 Telling the Time lesson | Implemented |
| Complete A1 course across eight modules (33 lessons) | Implemented (content pass) |
| Shared vocabulary data referenced by lessons | Implemented |
| Phrase explanations, pronunciation guides and examples | Implemented |
| Eight progressive A1 grammar checkpoints with worked examples and practice | Implemented (v0.11.0) |
| Noun gender and article metadata | Implemented for authored noun records |
| Multiple-choice recognition | Implemented |
| Hint-assisted self-assessed recall | Implemented |
| Selectable word-tile sentence construction | Implemented |
| Local progress tracking for recognition, recall, hints and sentence attempts | Implemented |
| Manual JSON progress export/import | Implemented |
| Expandable lesson cards with full-lesson or individual-section practice | Implemented |
| Automatic daily remote backups | Planned |
| First spaced-repetition review queue with recall-based scheduling | Implemented (initial version) |
| Upcoming review counts and per-word scheduled dates | Implemented (v0.7.2) |
| Picture-based vocabulary practice with separate progress and scheduling | Implemented (v0.13.0; illustrated prompts) |
| Audio and listening exercises | Planned |
| Conversation-partner practice | Planned (design specified) |
| Separate Mistake Review for vocabulary and grammar errors, with adaptive scheduling and graduation | Implemented (v0.12.0) |
| Adaptive weakness detection across broader exercise types | Planned |

## Running the app

**https://mrmanmatt.github.io/German-Learning-App/**

The app is a static site with no build step. It can be installed from a supported browser as a PWA. Open it online once so the app shell and A1 course data are cached; the core course can then load offline. When a new release is published, the service worker checks for it on app launch/return to foreground and activates it, refreshing the app once. Progress is stored in the browser on the device being used. Export a backup regularly from More → Data & backup. Importing a backup merges it with local progress; keep exported files somewhere safe.

## Repository structure

```
index.html
styles.css
app.js
manifest.webmanifest
sw.js
icons/app-icon.svg
data/
  vocabulary.json
  lessons.json
  grammar.json
  picture-prompts.json
docs/
  CONTENT-SCHEMA.md
  PROJECT-VISION.md
  SYLLABUS.md
  COURSE-BLUEPRINT.md
  GRAMMAR-PROGRESSION.md
  CONVERSATION-PRACTICE.md
  PICTURE-RECALL.md
  PWA.md
  MISTAKE-REVIEW.md
  A1-CONTENT-AUDIT.md
  LEARNING-METHODOLOGY.md
  VOCABULARY-SYSTEM.md
  SPACED-REPETITION.md
  APP-ARCHITECTURE.md
  DEVELOPMENT-ROADMAP.md
testing/
  README.md
  v0.14.0.md
  v0.13.0.md
  v0.12.0.md
  v0.10.0.md
  v0.7.0.md
  v0.6.1.md
  v0.4.0.md
  v0.3.0.md
```

## Development and testing

Course content is data-driven. Vocabulary is stored once and lessons reference stable vocabulary IDs. Learner progress remains separate from course content. Each release has a corresponding test record under `testing/`; see [testing/README.md](testing/README.md).

See [docs/CONTENT-SCHEMA.md](docs/CONTENT-SCHEMA.md) for the data model, [docs/SYLLABUS.md](docs/SYLLABUS.md) for the course direction, [docs/COURSE-BLUEPRINT.md](docs/COURSE-BLUEPRINT.md) for the detailed A1–B1 lesson plan, and [docs/DEVELOPMENT-ROADMAP.md](docs/DEVELOPMENT-ROADMAP.md) for planned work.

## References

- [Council of Europe — CEFR](https://www.coe.int/en/web/common-european-framework-reference-languages)
- [Goethe-Institut — German examinations and levels](https://www.goethe.de/en/spr/kup/prf.html)
- [Deutsche Welle — Learn German](https://learngerman.dw.com/)
