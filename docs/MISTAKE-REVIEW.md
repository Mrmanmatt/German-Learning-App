# Mistake Review — v0.12.0

## Purpose
Mistakes get their own learning loop. They are separate from ordinary vocabulary spaced repetition, return for targeted practice, gradually receive longer intervals and leave the active queue when there is evidence of improvement. History is retained.

## Separation
Standard Review tests whether learned vocabulary is due for ordinary recall. Mistake Review tests whether a previously difficult item or concept has become reliable. Success in one system never automatically clears or reschedules the other.

## Capture scope
| Source | Capture rule | Stored target |
|---|---|---|
| Vocabulary recognition | Incorrect multiple-choice answer | Vocabulary ID |
| Vocabulary recall | "Nearly", "Did not know" or hint-assisted response | Vocabulary ID |
| Grammar checkpoint | Incorrect answer | Checkpoint ID and question index |

Sentence builder, listening and conversation are outside this release's capture scope.

## Lifecycle
| State | Entry condition | Behaviour |
|---|---|---|
| New | First error | Due immediately |
| Needs attention | Repeated error or failed targeted practice | Short return interval |
| Improving | At least one clean targeted success | Widen intervals |
| Nearly resolved | Three clean targeted successes | Continue at longer intervals |
| Graduated | Four clean successes across at least three distinct Mistake Review sessions | Leave active queue; retain history |
| Reopened | A graduated target is missed again | Reactivate and restart its success run |

Vocabulary success requires unaided recall and the "I knew it" self-rating. A hint, "Nearly" or "Did not know" is not a clean success. Grammar success requires a correct answer to the linked checkpoint question. A failed targeted attempt resets the success run and schedules another attempt for the following day. A later source error reopens a graduated record immediately.

## Scheduling
Clean-success intervals: 1, 2, 4, 7, 14 and 30 days (capped at 30). Failed attempts return after one day. These are transparent starting values to tune through real use.

## Review experience
The Review page contains two visibly separate queues. Mistake Review shows due, active and graduated counts, an interruptible practice entry point, and an expandable active list. Vocabulary practice uses an English prompt, optional clue, German answer and self-rating. Grammar practice replays the linked checkpoint question with explanatory feedback. Unattempted records remain due.

## Progress and backup
Progress summarises active and graduated mistakes. Records live in the local progress object and are included in JSON backup export/import. Older backups without a mistakes field remain valid.

## Testing
Verify capture rules, independence from standard review, interval growth, failure reset, graduation/reactivation, backup compatibility and mobile presentation.