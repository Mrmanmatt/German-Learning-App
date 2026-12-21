# Application architecture

## Initial technical direction

A lightweight static web application suitable for GitHub Pages. Prioritise a reliable mobile browser experience and an installable PWA where practical. Avoid introducing a backend, accounts or build tooling before they are justified.

## Architectural boundaries

1. **Content:** syllabus, lessons, vocabulary, grammar notes and dialogues stored as structured data.
2. **Exercise engine:** reusable exercise types that render content and report outcomes.
3. **Learning logic:** confidence, review scheduling, progress and weakness detection.
4. **Persistence:** local browser storage initially, behind a small service interface so a future sync option is possible.
5. **Presentation:** mobile-first screens and accessible reusable components.

## Proposed content organisation

As content grows, use data files grouped by purpose:
- vocabulary;
- grammar concepts;
- lessons and module metadata;
- conversations and listening scripts;
- exercise definitions.

Do not duplicate a vocabulary item simply because it appears in multiple lessons.

## Learner data

Keep learner progress separate from course content. Store review history, confidence by skill direction, completed outcomes and preferences locally. Include a clear export/backup path before significant amounts of progress accumulate.

## Mobile-first requirements

- Design for narrow phone screens first.
- Large touch targets and readable text.
- Minimal typing; favour taps and selectable word tiles.
- Audio controls reachable without awkward scrolling.
- Short activities and clear progress feedback.
- Responsive enhancement for tablets and desktop.

## Privacy and reliability

The first version should work without an account and keep progress on the device. Explain that clearing browser data may remove locally stored progress. Consider export/import before adding more complex persistence.

## Future PWA

A manifest, suitable app icons and a service worker can be added when the core app shell is stable. Offline behaviour should be tested rather than assumed.
