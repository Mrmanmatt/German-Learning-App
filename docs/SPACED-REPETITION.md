# Spaced repetition and learner progress

## Purpose

Bring learning material back shortly before it is likely to be forgotten, while avoiding needless repetition of items already recalled reliably.

## Initial approach

Use a simple, transparent scheduling model first. Do not attempt to reproduce every feature of Anki in the first release.

Each review event records:
- item ID and skill direction;
- exercise type;
- outcome (correct/incorrect or self-rating);
- whether a hint was used and how much help was needed;
- timestamp;
- next review date;
- response confidence where available.

## Suggested self-ratings

| Rating | Meaning | Scheduling implication |
|---|---|---|
| Knew it | Unaided, confident recall | Increase interval |
| Nearly | Slow, uncertain or needed a small hint | Shorter interval |
| Didn't know | Could not recall without answer | Reintroduce soon |

A correct multiple-choice answer is recognition, not unaided recall. It should update recognition progress without automatically granting the longest recall interval.

## Separate skill states

Maintain separate review states for important directions, such as German-to-English and English-to-German. Audio recognition and sentence use can be tracked as additional skills when those exercise types are implemented.

## Mistake history

Keep a central history of errors and recurring patterns. The app should be able to surface:
- items repeatedly missed;
- vocabulary known receptively but not productively;
- noun gender errors;
- recurring grammar or word-order difficulties;
- listening items that are harder than their written equivalents.

Use this history to create short targeted practice.

## Scheduling principles

- New or missed material returns relatively soon.
- Confident unaided recall receives a longer interval.
- Hints and guesses reduce the strength of a successful result.
- Repeated success gradually increases intervals.
- Reviews should be mixed with new learning and contextual use.
- A missed day does not create a penalty or reset progress.

Exact interval values and algorithm behaviour are an implementation decision to validate during the spaced-repetition milestone.
