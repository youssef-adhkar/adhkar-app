# Encyclopedia bulk ingest (work in progress)

Resumable pipeline for growing the encyclopedia from islamqa.info.

- `pipeline.py discover <minutes>` — BFS the Arabic topic tree, appends answer ids to `ids.jsonl`.
- `pipeline.py verify <minutes>` — fetches each answer page, extracts title/question/answer/date,
  and stores an entry only if the stored text is a verbatim substring of the page after
  whitespace normalisation. Verified ids go to `done.txt`, entries to `entries.jsonl`.
- Both phases are append-only and safe to restart; re-running never re-verifies a done id.

State at the last checkpoint is committed with the script so a sandbox reset cannot lose it.

## Known issue: one oversized blob in history (2026-12-07)

Commit `4b94130` stored the raw `entries.jsonl` (about 97 MB) before the push limit was hit.
That blob is in the published history and makes the repo large. It is harmless but untidy.
Decision on 2026-12-07: do NOT rewrite history while a release run is in progress - the update
feed and the release assets matter more than repo size. Revisit after the release is in the
user's hands, and only with the user's explicit approval, because a rewrite means a force-push
and re-tagging. From that commit onward the raw file is gitignored and checkpoints are
gzipped 5,000-entry chunks under `notes/mwbulk/chunks/`.
