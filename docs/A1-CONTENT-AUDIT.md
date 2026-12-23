# A1 content audit — v0.10.0

## Scope reviewed
- 33 A1 lessons across the eight A1 modules.
- 198 shared vocabulary records after consolidating three duplicate lexical records.
- 117 sentence-building prompts and their ordered German token sequences.
- Lesson grammar notes, course ordering, vocabulary references and noun metadata.
- Compatibility of the content changes with locally stored progress and imported backups.

This is a content and consistency audit, not a claim of formal external proofreading or live browser testing.

## Changes made

### Vocabulary consistency
- Consolidated duplicate records for `alt`, `lernen` and `der Platz`.
- Updated lesson references to use the canonical vocabulary IDs and preserved topic associations.
- Added a progress migration for retired IDs `alt-family`, `lernen-de` and `der-platz-hier`. Recognition, recall, hint and review history are merged into the canonical word.
- Applied the same migration to imported backups, so older exports do not reintroduce orphaned duplicate progress.
- Added part-of-speech and grammatical-gender metadata to article-led nouns; added plural forms where confidently known.

### Lesson order and grammar
- Reordered the 33 lessons to follow the syllabus sequence: first contact, personal information, people and family, numbers/time, food, daily life, places/directions, then shopping.
- Strengthened the People and Family explanation so noun gender, articles, possessives and the first masculine accusative pattern are connected.
- Made the Food and Drinks explanation explicit that articles are part of learning each noun.
- Refined the first A1 explanation of `kein` versus `nicht` to avoid presenting the distinction as an absolute one-word rule.

### Sentence and example corrections
- Added the missing comma in `Mir geht's gut, danke.`
- Added the comma before `aber` in `Mein Bruder ist klein, aber nett.`
- Changed left/right direction prompts to the more natural `Gehen Sie nach links/rechts.`
- Added request commas in short café/table phrases, e.g. `Einen Kaffee, bitte.`
- Improved the word order in `Ich spreche sehr gut Englisch.`

## Findings and limitations
- All 33 lessons retain valid vocabulary references.
- The audit checked all 117 sentence prompts for intended meaning and German token order; corrections above were applied where needed.
- Noun article/gender metadata is now available for authored noun records. Plural metadata is only added where a reliable everyday form is clear.
- Pronunciation spellings remain learner-friendly approximations, not IPA. They need a separate audio-led review when listening is implemented.
- A human learner should still test the revised sequence on a phone. Static validation cannot establish that every explanation is immediately clear to a beginner.

## Future teaching design agreed
- Dedicated grammar explanations with cumulative checkpoints: see [GRAMMAR-PROGRESSION.md](GRAMMAR-PROGRESSION.md).
- Varied conversation partners testing understanding and response selection: see [CONVERSATION-PRACTICE.md](CONVERSATION-PRACTICE.md).
- Picture-to-word spoken recall with separate tracking: see [PICTURE-RECALL.md](PICTURE-RECALL.md).
