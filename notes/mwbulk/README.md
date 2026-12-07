# Encyclopedia bulk ingest (work in progress)

Resumable pipeline for growing the encyclopedia from islamqa.info.

- `pipeline.py discover <minutes>` — BFS the Arabic topic tree, appends answer ids to `ids.jsonl`.
- `pipeline.py verify <minutes>` — fetches each answer page, extracts title/question/answer/date,
  and stores an entry only if the stored text is a verbatim substring of the page after
  whitespace normalisation. Verified ids go to `done.txt`, entries to `entries.jsonl`.
- Both phases are append-only and safe to restart; re-running never re-verifies a done id.

State at the last checkpoint is committed with the script so a sandbox reset cannot lose it.
