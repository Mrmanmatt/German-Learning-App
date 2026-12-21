# Course content schema — v1

The app stores course content separately from learner progress. Vocabulary is authored once in `data/vocabulary.json`; lessons reference stable vocabulary IDs in `data/lessons.json`. This lets the same word appear in multiple lessons and exercise modes without duplicating its definition.

## Vocabulary record

Required:
- `id`: permanent, unique kebab-case identifier.
- `german`: German headword or useful phrase.
- `english`: concise English meaning.
- `level`: CEFR level.

Optional:
- `pronunciation`: learner-friendly pronunciation guide (not IPA).
- `partOfSpeech`, `gender`, `plural`: grammatical metadata where applicable.
- `example`, `exampleEnglish`: contextual example and translation.
- `note`: usage or grammar guidance.
- `audio`, `image`: future asset references.
- `topics`: topic tags.

## Lesson record

- `id`: stable lesson identifier.
- `title`, `level`, `description`, `estimatedMinutes`.
- `vocabularyIds`: ordered references to vocabulary records.
- `grammar`: concise contextual grammar explanation.
- `sentences`: sentence-building activities, each with a stable `id`, English prompt and ordered German `tokens`.

## Learner progress

Progress is stored separately in browser storage. Vocabulary progress tracks:
- Recognition correct and incorrect counts.
- Unaided/assisted recall ratings.
- Hint usage and last practice timestamp.

Sentence activity has a separate attempt count. Content IDs must remain stable across edits so progress is not orphaned.

## Validation rules

- IDs are unique within their collection and stable once published.
- Every lesson vocabulary reference must resolve to a vocabulary record.
- Sentence tokens must form a correct, natural German sentence.
- German spelling, capitalisation, articles and punctuation must be checked before release.
- Distractors must be plausible but unambiguous.
- Do not store learner progress inside course content files.
