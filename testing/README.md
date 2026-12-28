# Version testing records

This folder is the release-by-release testing log for the German Learning App.

For every release, user-facing fix or temporary testing aid:
1. Increment the version shown in the app header and README before publishing. Update the version listed for every main file in the header's File versions panel, and update cache-busting query strings on every loaded JS, CSS and JSON asset to match. Clearly label temporary testing controls and record their planned removal. Create a file named `vX.Y.Z.md` for the new version. Include checks for each independently accessible lesson section and ensure standalone practice does not falsely mark the full lesson complete.
2. Record the build scope and test checklist before release.
3. Test on a real phone as well as desktop where relevant.
4. Record results, defects, browser/device details and follow-up GitHub Issues.
5. Do not mark a test passed unless it has actually been performed.

Use the latest version's test record as the checklist for the next validation session.

Completed lessons should offer direct entry to each individual activity (vocabulary, recognition, recall and sentence building), not just a full-lesson restart.


The Learn should prioritise the next incomplete lesson. Review should provide access to completed lessons, Progress should summarise recorded learning activity, and infrequent maintenance tools such as backup and restore should live under More.


The More page's Data & backup panel should retain the same inset spacing and visible border as the other standard content panels.


The scheduled Review queue should offer every due word, allow the learner to end a session at any point, and leave unattempted words due for the next session. Recall outcomes schedule reviews; recognition must not be counted as productive recall.


Version 0.7.1 fixes review-state initialisation when loading existing progress. Confirm the app loads with both existing progress and an empty progress store.

Version 0.7.2 exposes the upcoming review schedule. Review and Progress show counts for later today, tomorrow, the next 2–7 days and later; an expandable list shows each scheduled word, date and local time. Confirm the display agrees with saved nextDueAt values and that due words remain in the active queue.


Version 0.8.0 adds three A1 lessons and new shared vocabulary. Check all lesson sections independently, verify German number/day/time expressions and confirm the expanded vocabulary count and review schedule.


Version 0.9.0 expands the app to the complete first-pass A1 course: 33 lessons across eight modules. Check lesson ordering, all independent activity entry points, vocabulary references, German examples, sentence answers and preservation of existing progress. Audio and dialogue activities are not included in this release.


Version 0.10.0 audits the A1 course content. Confirm that duplicate vocabulary aliases migrate existing progress and imported backups, noun article/gender metadata is consistent, lesson order follows the syllabus, and corrected German sentence prompts display and build correctly. Grammar checkpoints, picture recall and conversation partners are documented future work, not implemented in this release.


Version 0.11.1 adds eight progressive grammar checkpoints. Check each checkpoint unlocks only after its prerequisite lesson is completed, its explanation and examples render on mobile, all practice questions give useful feedback, progress appears separately in Progress, and export/import preserves grammar results. See [v0.11.1.md](v0.11.1.md).


Version 0.11.1 moves the Continue Learning panel above the grammar overview and completes pronunciation cues for every existing vocabulary record. See [v0.11.1.md](v0.11.1.md).


Version 0.12.0 adds separate Mistake Review for vocabulary recognition/recall and grammar checkpoint errors. Check capture, independent scheduling, progressive intervals, graduation/reactivation, backup merge and mobile presentation. See [v0.12.0.md](v0.12.0.md).


Version 0.13.0 adds illustrated Picture Recall for concrete A1 words. Check that prompts contain no English/German labels before reveal, variants rotate, noun answers include their article, hint use cannot count as clean success, and picture scheduling/progress remain independent from ordinary recall. Confirm uncertain picture responses enter Mistake Review and backup export/import preserves picture records. See [v0.13.0.md](v0.13.0.md).


Version 0.14.0 makes the app installable as a PWA. Check manifest scope under the GitHub Pages repository path, first-load caching, offline shell/course access, install flow, automatic service-worker update/reload, and preservation of local progress. See [v0.14.0.md](v0.14.0.md) and [docs/PWA.md](../docs/PWA.md).
