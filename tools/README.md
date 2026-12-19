# No Slop Allowed companion tools

This folder contains the local writing linter and browser dashboard. These tools run separately from the AI chat skill; they do not automatically inspect or modify conversations.

## Requirements

- Node.js 20 or newer for the linter and automated tests.
- A modern browser for the dashboard.

## Run the linter

From the repository root:

```bash
node tools/no-slop-linter.js path/to/draft.txt
```

The linter prints a JSON report containing word, sentence, paragraph, and character counts, phrase matches, pattern matches, and repeated-word observations.

Exit codes:

| Code | Meaning |
| --- | --- |
| `0` | No heuristic findings were detected. |
| `1` | One or more heuristic findings need review. |
| `2` | Missing input, unreadable file, or invalid invocation. |

A finding is a prompt for human review, not proof that a sentence is wrong. Review the context before changing your writing.

## Run automated tests

From the repository root:

```bash
npm run test:ci
```

This runs JavaScript syntax checks and the dependency-free Node.js test suite. GitHub Actions also runs the checks on Node.js 20 and 22 for pushes to the main or release branches and pull requests targeting main.

## Open the dashboard

1. Open `tools/no-slop-dashboard.html` in a modern browser.
2. Follow the instructions displayed in the dashboard.
3. Treat browser-stored samples as local to that browser profile. Do not store confidential material in a shared or public browser profile.

## Scope and limitations

- The linter uses regular expressions and simple counts; it does not understand meaning like a human editor.
- Some matches can be false positives or miss context-dependent wording.
- The linter does not rewrite text.
- The dashboard and linter are companion utilities, not native slash-command handlers.
- The slash-style commands are interpreted through the AI skill instructions in `skills/no-slop-writing/SKILL.md`.


## Privacy and sample handling

Voice samples are stored in browser localStorage on the current device and browser profile. This storage is not encrypted. Do not save passwords, tokens, government IDs, financial or medical details, confidential documents, or private messages. The dashboard includes a Delete all samples control. Exported JSON backups are separate files and must be deleted separately.

See the repository's PRIVACY.md and SECURITY-INCIDENT-RESPONSE.md for the policy and response procedure.
