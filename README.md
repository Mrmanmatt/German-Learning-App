# German Learning App

A mobile-first German-learning app designed around practical conversation, CEFR-aligned progression and durable recall.

> **Current version: 0.1.0 — Project foundation**
>
> This repository currently contains the project documentation and an initial GitHub Pages landing page. Interactive lessons, vocabulary tracking, audio and spaced repetition are planned, not yet implemented.

## Learning goal

Build practical conversational German from beginner level towards **CEFR B1**, with **A2** as the first major milestone. The course prioritises understanding and participating in everyday conversations over exam preparation or written exercises.

## Principles

- CEFR-aligned outcomes, informed by Goethe-Institut resources.
- Conversation-first: listening, comprehension, speaking practice and useful interaction.
- Explain grammar so learners can construct original sentences.
- Teach useful vocabulary in context and revisit it over time.
- Mix recognition with unaided recall; self-assessment is explicit where speech recognition is unavailable.
- Mobile-first, short sessions and touch-friendly controls.
- No streak pressure, guilt or punishment for taking breaks.
- Local-first progress storage initially; no account or backend requirement for the first release.

## Current status

| Area | Status |
|---|---|
| Project vision and learning principles | Documented |
| CEFR A1–B1 syllabus direction | Documented |
| Learning methodology | Documented |
| Vocabulary and review model | Proposed |
| Mobile-first architecture | Proposed |
| Roadmap | Documented |
| Initial landing page | Implemented |
| Interactive lessons and progress | Planned |
| Audio and listening exercises | Planned |

## Repository structure

```
index.html
README.md
docs/
  PROJECT-VISION.md
  SYLLABUS.md
  LEARNING-METHODOLOGY.md
  VOCABULARY-SYSTEM.md
  SPACED-REPETITION.md
  APP-ARCHITECTURE.md
  DEVELOPMENT-ROADMAP.md
```

## Development approach

The syllabus and learning model are the source of truth for course content. The app should use reusable exercise types over shared learning records, rather than hard-coding every activity as a separate lesson. Work is tracked through GitHub Issues.

## References

- [Council of Europe — CEFR](https://www.coe.int/en/web/common-european-framework-reference-languages)
- [Goethe-Institut — German examinations and levels](https://www.goethe.de/en/spr/kup/prf.html)
- [Deutsche Welle — Learn German](https://learngerman.dw.com/)

See [docs/SYLLABUS.md](docs/SYLLABUS.md) for the proposed course structure and [docs/DEVELOPMENT-ROADMAP.md](docs/DEVELOPMENT-ROADMAP.md) for delivery stages.
