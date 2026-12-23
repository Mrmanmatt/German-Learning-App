# Picture-to-word recall specification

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
