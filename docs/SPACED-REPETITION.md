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


## First implementation (v0.7.0)

The first implementation uses one primary productive-recall schedule per vocabulary item. A word enters the system on first encounter in vocabulary learning, recognition or recall. New words are initially due after one day. If the learner recalls a word before its initial due date as part of a lesson or standalone recall activity, that result sets its next due date.

Initial intervals:

| Outcome | Next interval |
|---|---:|
| Did not know | 1 day |
| Nearly / needed a hint | 2 days |
| Knew it without a hint | 4 days initially, then 7, 14, 30 and 60 days after continued successful recall |

A missed or hint-assisted answer does not earn the longer successful-recall progression. Recognition attempts update recognition statistics only and do not extend the recall interval. The Review page offers every currently due word in one session. The learner can exit at any time; words not attempted remain due. A missed day does not reset the schedule or create a penalty.

Existing progress records that have a lastSeen timestamp but no review schedule are migrated as already encountered and made due immediately, so previously practised vocabulary is not lost from the review system. Review state is included in JSON backups.

This is intentionally a transparent first pass. The interval values, ordering and learner experience should be adjusted based on real use rather than treated as a scientifically precise prediction.

## Schedule visibility (v0.7.2)

The Review and Progress pages show how many words are scheduled later today, tomorrow, in 2–7 days and beyond. An expandable date-by-date list displays each upcoming vocabulary item, its English meaning, the local calendar date and its scheduled local time. These are the timestamps stored in each item's `review.nextDueAt`; the display does not alter scheduling. Items already due remain in the active Review queue.


## Separate Mistake Review (v0.12.0)

Mistake Review is independent of the standard vocabulary recall schedule. A word can be due for ordinary spaced repetition and also be active in Mistake Review; completing one queue does not clear or reschedule the other.

### What is recorded
- Incorrect vocabulary recognition answers.
- Vocabulary recall rated "Nearly" or "Did not know", including hint-assisted responses.
- Incorrect grammar checkpoint answers, linked to the exact checkpoint question.

Each record stores category/source, occurrence history, practice attempts, clean successes, lifecycle state and next due date. It is included in local progress backups.

### Lifecycle
| State | Meaning |
|---|---|
| New | First recorded error, ready for targeted practice |
| Needs attention | Repeated error or unsuccessful targeted attempt |
| Improving | At least one clean targeted success |
| Nearly resolved | Three clean targeted successes |
| Graduated | Four clean successes across at least three separate Mistake Review sessions |
| Reopened | A graduated target is missed again |

Vocabulary success requires unaided recall and the "I knew it" rating. Grammar success requires a correct answer to the linked checkpoint question. An unsuccessful targeted attempt resets the success run and schedules another attempt for the following day. Graduated records remain in history; a later error reopens them.

### Independent scheduling
Clean-success intervals are 1, 2, 4, 7, 14 and 30 days. Mistake practice never changes the normal recall interval, and ordinary recall success does not graduate a mistake. Unattempted records remain due; active records not yet due remain visible.

### Scope and limitations
The first implementation covers vocabulary recognition/recall and grammar checkpoint questions. Sentence-builder, listening and conversation mistakes are not yet captured. Grammar practice currently reuses the exact question that exposed the weakness; varied concept-level practice is a future improvement. The lifecycle is a practical adaptive rule, not a scientifically calibrated mastery estimate.


## Picture Recall (v0.13.0)

Picture Recall has its own per-vocabulary record in `progress.pictureRecall`. It is not merged into the standard English-prompt recall schedule. A clean unaided response receives intervals of 1, 2, 4, 7, 14 and 30 days. A nearly response returns after two days; an unknown or hint-assisted response returns after one day and is also captured by Mistake Review. Recognition, ordinary recall and picture recall remain distinct measures.
