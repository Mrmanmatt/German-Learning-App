# Development roadmap

Milestones are capability gates, not calendar deadlines. Each phase should be small enough to test on a phone before moving on.

## Phase 0 — Project foundation
- [x] Confirm product direction and conversation-first goal.
- [x] Establish CEFR A1–B1 syllabus direction.
- [x] Document learning methodology and vocabulary/review model.
- [x] Formalise v1 structured content schema.
- [x] Draft detailed A1–B1 lesson-by-lesson course blueprint (`docs/COURSE-BLUEPRINT.md`).
- [x] Review and lock the detailed lesson sequence and module outcomes.

## Phase 1 — First learning loop (POC 0.2.0)
- [x] Mobile-first app shell.
- [x] First Contact starter lesson.
- [x] Multiple-choice recognition and self-assessed recall.
- [x] Local progress persistence.
- [x] Initial phone test by user; feedback incorporated.

## Phase 2 — Structured A1 learning (POC 0.3.x–0.4.x)

- [x] 0.4.0: Replace the temporary testing shortcut with expandable lessons and independent practice entry points for vocabulary, recognition, recall and sentence building.
- [x] 0.4.3: Move progress export/import into a collapsed Data & Backup panel so the home screen prioritises learning.

- [x] 0.3.1: Fix shuffled sentence tile mapping; make hint-assisted recall ratings honest; show sentence feedback in a centred overlay.
- [x] Separate shared vocabulary records from lesson records.
- [x] Add About Me lesson.
- [x] Add Where I'm From lesson with cumulative country and language vocabulary.
- [x] Implement selectable word-tile sentence construction.
- [x] Track recognition, recall confidence, hints and sentence attempts separately.
- [x] Add manual JSON progress export/import.
- [x] Add per-version testing records under `testing/`.
- [ ] Complete user testing of v0.3.0 on phone.
- [ ] Review all German content and exercise answers.

- [x] 0.6.0: Add Learn / Review / Progress / More navigation, focus the Learn page on the next incomplete lesson, separate completed lessons for review, and move backup tools under More.

## Phase 3 — Improve retention and exercise variety
- [x] 0.7.0: Add first spaced-repetition queue for all encountered vocabulary, with recall-based intervals and interruptible sessions.
- [x] 0.7.2: Show upcoming review counts and each word's next scheduled date/time on Review and Progress.
- [ ] Validate and tune spaced-repetition intervals through real use.
- [x] 0.9.0: Add People and Family, Numbers and Days, and Telling the Time lessons, with shared vocabulary and sentence-building practice.
- [x] 0.9.0: Populate all eight A1 modules with 33 lessons and expanded shared vocabulary/sentence content.
- [x] 0.10.0: Audit A1 content, correct language and sentence issues, consolidate duplicate vocabulary safely, add noun gender metadata and align lesson order with the syllabus.
- [x] 0.11.1: Add eight dedicated A1 grammar checkpoints with plain-language explanations, worked examples, understanding checks and separate progress tracking.
- [x] 0.12.0: Add a separate Mistake Review queue for vocabulary and grammar errors, with independent scheduling, progressive practice and graduation.
- [x] 0.13.0: Add illustrated A1 Picture Recall with independent progress, scheduling, Mistake Review integration and backup support.
- [x] 0.14.0: Make the app installable as a PWA, cache the app shell and A1 content for offline use, and add automatic service-worker update handling.\n- [ ] 0.15.0: Add an A1 conversation-partner engine with varied, structured multi-turn dialogues.
- [ ] 0.16.0: Expand conversation partners through A2/B1 and add listening/audio practice.
- [ ] 0.16.0: Extend weakness detection to sentence building, listening and conversation, and generate broader targeted practice.
- [ ] Add safer backup merge/restore validation and backup reminders.

## Phase 4 — Listening and conversation
- [ ] Add spoken word and phrase audio.
- [ ] Add short listening comprehension activities.
- [ ] Make speaking prompts and self-assessment explicit.
- [ ] Extend the conversation engine to less predictable A2/B1 exchanges.

## Phase 5 — Resilience and adaptive learning
- [ ] Implement automatic remote daily backups and recovery (see GitHub Issue #5).
- [ ] Identify recurring vocabulary and grammar weaknesses.
- [ ] Recommend targeted practice based on evidence.
- [x] Evaluate and implement PWA installation and offline support (v0.14.0).

## Delivery principles
- Keep the repository as the source of truth.
- Update README feature status when functionality changes.
- Maintain a `testing/vX.Y.Z.md` checklist for every release.
- Do not describe planned functionality as implemented.
- Validate each milestone on a phone.

- [x] 0.6.1: Restore consistent internal padding and button spacing in the More → Your Data panel.


## Delivered maintenance release
- [x] **0.11.1** — Put Continue Learning before the grammar overview on Learn and complete pronunciation cues for all 198 existing vocabulary records.


## Delivered release
- [x] **0.12.0** — Add an independent Mistake Review lifecycle for vocabulary and grammar errors, including adaptive return intervals, graduation, reactivation and backup support.


## Delivered release
- [x] **0.13.0** — Add illustrated picture-to-German recall for concrete A1 vocabulary, with alternative visual prompts, separate recall statistics and intervals, Mistake Review capture, and backup compatibility.


## Delivered release
- [x] **0.14.0** — Add installable PWA metadata, app icon, offline app-shell/course-data caching, online/offline status and automatic service-worker updates. Progress remains local to each browser installation.
