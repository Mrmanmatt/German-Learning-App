# Application architecture

## Technical direction

A lightweight static web application hosted on GitHub Pages. It is a single-user personal learning tool; accounts, registration and multi-tenant architecture are out of scope unless that requirement changes.

## Architectural boundaries

1. **Content:** structured vocabulary and lesson records in JSON.
2. **Exercise presentation:** reusable learning, recognition, recall and sentence-building flows.
3. **Learning logic:** progress counters, confidence and future review scheduling.
4. **Persistence:** browser local storage, with explicit JSON export/import and a future remote backup option.
5. **Presentation:** mobile-first screens and accessible touch controls.

## Content organisation

- `data/vocabulary.json`: canonical vocabulary records, each with a stable ID.
- `data/lessons.json`: lesson metadata, vocabulary ID references, grammar explanation and sentence activities.
- `docs/CONTENT-SCHEMA.md`: schema definitions and validation rules.

Do not duplicate vocabulary records across lessons. Reuse a vocabulary ID in as many lessons and exercise modes as needed.

## Learner data

Progress is stored separately from course content. Recognition correct/incorrect counts, recall ratings, hint usage, sentence attempts and completed lessons are tracked independently. Content IDs must remain stable so that content updates do not orphan progress.

## Backup and recovery

The current app offers manual JSON export/import. Import merges incoming counters and completed lessons with local progress rather than simply replacing the local data. This is an interim safeguard, not an automatic remote backup. Daily remote backups remain tracked in GitHub Issue #5; a GitHub Actions schedule cannot directly access phone-local storage.

## Mobile-first requirements

- Design for narrow phone screens first.
- Large touch targets and readable text.
- Minimal typing; favour taps and selectable word tiles.
- Short activities and clear progress feedback.
- Responsive enhancement for tablets and desktop.

## Privacy

The app is intended for one learner and currently requires no account. Progress stays in the browser unless the user exports a backup. Clearing browser data may remove locally stored progress.
