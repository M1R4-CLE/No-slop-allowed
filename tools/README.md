# No Slop Allowed v2 local companion

## Dashboard
Open `no-slop-dashboard.html` in a modern browser. It includes a regex-based linter, live word/sentence/paragraph counts, repeated-word checks, and a voice-sample library. Samples are stored in that browser's localStorage only. They are not sent to ChatGPT or synced across devices. Use **Export voice library** to make a backup.

## Node.js linter
Requires Node.js. From this folder, run:

```bash
node no-slop-linter.js path/to/draft.txt
```

The command prints a JSON report. Exit code `1` means findings were detected; `0` means no findings; `2` means usage or file error.

## Limits
Regex checks are mechanical indicators. Some matches may be acceptable in context, and regex cannot determine whether writing sounds natural, is factually accurate, or follows the user's intended meaning. The companion tools run locally and are not automatically callable from a ChatGPT conversation.
