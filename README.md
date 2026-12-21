# German Learning App

A mobile-first German-learning app designed around practical conversation, CEFR-aligned progression and durable recall.

> **Current version: 0.2.0 — First working proof of concept**
>
> The app now contains a complete first learning loop for an A1 starter lesson: learn useful phrases, practise recognition, self-assess recall and save progress locally. This is an early prototype, not the finished course.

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

## Current features

| Feature | Status |
|---|---|
| Mobile-first app shell and visual design | Implemented |
| A1 First Contact lesson (10 useful words/phrases) | Implemented |
| Phrase explanations, pronunciation guides and examples | Implemented |
| Multiple-choice recognition practice | Implemented |
| Self-assessed recall (knew it / nearly / didn't know) | Implemented |
| Local progress persistence in browser storage | Implemented |
| Basic session completion summary | Implemented |
| Full spaced-repetition scheduling | Planned |
| Picture-based vocabulary practice | Planned |
| Audio and listening exercises | Planned |
| Sentence construction and dialogue practice | Planned |
| Progress export/import and cross-device sync | Planned |

## Running the app

The project is a static web app and is deployed through GitHub Pages:

**https://mrmanmatt.github.io/German-Learning-App/**

No build step or account is required. Progress is stored in the browser on the device being used. Clearing browser/site data may remove it.

## Repository structure

```
index.html
styles.css
app.js
data/
  a1-first-contact.json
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

The syllabus and learning model are the source of truth for course content. The app uses reusable exercise flows over shared learning records, rather than hard-coding every activity as a separate lesson. Learner progress is kept separate from course content. Work is tracked through GitHub Issues.

The POC is intentionally small. Test it on a real phone, identify usability and learning issues, then extend the underlying model before adding more content or complex features.

## References

- [Council of Europe — CEFR](https://www.coe.int/en/web/common-european-framework-reference-languages)
- [Goethe-Institut — German examinations and levels](https://www.goethe.de/en/spr/kup/prf.html)
- [Deutsche Welle — Learn German](https://learngerman.dw.com/)

See [docs/SYLLABUS.md](docs/SYLLABUS.md) for the proposed course structure and [docs/DEVELOPMENT-ROADMAP.md](docs/DEVELOPMENT-ROADMAP.md) for delivery stages.
