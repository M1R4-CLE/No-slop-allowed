# No Slop Allowed local tools

## Node.js linter

Run:

```bash
node tools/no-slop-linter.js path/to/draft.txt
```

The linter prints a JSON report. Exit codes:
- `0`: no rule hits or repeated-word flags
- `1`: one or more rule hits or repeated-word flags
- `2`: missing argument or file-read error

## Browser dashboard

Open `tools/no-slop-dashboard.html` in a modern browser. Draft checks run locally in the page. The voice-sample library uses that browser profile's `localStorage`; it is not synced to ChatGPT or uploaded. Export a JSON backup before clearing browser data.

## Limits

Regex checks can produce false positives and cannot judge meaning, factual accuracy, tone, or whether a phrase is appropriate in context. Sentence counts are estimates. Context-dependent `rather than` and `from ... to ...` patterns are intentionally left for human review rather than flagged mechanically. The assistant must still apply the writing rules in the conversation.
