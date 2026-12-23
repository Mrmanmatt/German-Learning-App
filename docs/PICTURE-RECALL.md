# Picture-to-word recall specification

## Status — implemented in v0.13.0

The first implementation uses emoji-style pictograms as visual illustrations, not photographs. It covers a curated set of concrete A1 words. Each target has alternative prompt variants where practical. Picture progress and scheduling are stored independently from ordinary vocabulary recall. Uncertain or hint-assisted responses are also added to Mistake Review. Speech recognition and pronunciation scoring are not included; the learner self-assesses.

## Purpose

Picture recall trains the learner to retrieve a German word from a visual concept, rather than recognising a German word or translating an English prompt.

## Session flow
1. Show one clear image with no German or English label.
2. Ask the learner to say the German word aloud.
3. Allow an optional hint, but do not reveal the answer automatically.
4. Reveal the German headword and English meaning.
5. Ask the learner to self-assess: knew it unaided, nearly / needed a hint, or did not know it.
6. Move to the next image and schedule review using the picture-recall outcome.

Typing is not required. The first implementation can use spoken self-assessment; speech recognition is not implied.

## Vocabulary and image rules
- Start with concrete, visually distinct A1 words: food, household objects, animals, people, places and common actions.
- Do not force an image onto abstract words, grammar particles or phrases that cannot be represented clearly.
- For nouns, the target answer includes its article: `der Apfel`, not only `Apfel`.
- Use multiple image variants for the same concept (for example, an apple on a table and apples in a shop) so the learner cannot memorise one flashcard composition.
- Images should show one unambiguous primary concept and avoid unnecessary text, labels or embedded translations.
- Store image references as data assets so the same vocabulary ID can be practised with more than one image.
- Provide meaningful alt text and ensure image loading failure does not prevent other revision.

## Review and measurement
- Picture recall is a separate activity and separate progress measure from English-to-German recall, multiple-choice recognition and sentence construction.
- Hint-assisted picture recall is recorded separately from unaided success.
- Reuse the existing spaced-repetition principle, but do not silently treat picture recognition as spoken recall.
- The review selector should favour due words that have usable image variants.
- A word without an image remains eligible for other review methods.

## Quality gates
- The image must depict the intended concept clearly.
- Avoid ambiguous pictures where several equally likely German words fit.
- Include article/gender in the answer for nouns.
- Rotate image variants and avoid repeating the same image too often.
- Keep sessions short and interruptible.


## First implementation details
- 36 curated concrete A1 targets are supplied in `data/picture-prompts.json`.
- Each target has two visual variants with descriptive alt text. A variant is rotated to avoid immediate repetition.
- Sessions contain up to ten due or new prompts and can be exited at any time.
- Clean unaided success intervals: 1, 2, 4, 7, 14 and 30 days. Nearly returns after two days; unknown or hint-assisted attempts return after one day.
- Picture attempts, self-ratings and hint counts are stored under `progress.pictureRecall`; they do not alter ordinary recall scheduling.
- Nearly, unknown and hint-assisted outcomes create/update a vocabulary Mistake Review record.
- Emoji pictograms are a lightweight first visual set. Photographic/contextual image assets are a future content-quality improvement.
