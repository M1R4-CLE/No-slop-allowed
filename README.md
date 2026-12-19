# No Slop Allowed
<p align="center">
<img src="image/No-Slop-Allowed%20v2.1.png" alt="No Slop Allowed visual banner" width="100%">
</p>

<p align="center">Write naturally. Think clearly. Keep your own voice.</p>

<p align="center">
 <strong> Less robotic wording · Better writing · Honest feedback</strong>
</p>

<p align="center">
 <img alt="Version" src="https://img.shields.io/badge/version-0.3.0--security-preview-blue">
 <img alt="Purpose" src="https://img.shields.io/badge/purpose-writing%20%26%20analysis-purple">
 <img alt="Platforms" src="https://img.shields.io/badge/AI%20platforms-multi--platform-brightgreen">
</p>

No Slop Allowed is a reusable set of AI writing instructions, workflows, and companion tools. It helps AI assistants produce clear, natural, useful writing while avoiding generic filler, repetitive phrasing, formulaic transitions, and unnecessarily complicated language.

It is designed for students, researchers, professionals, developers, and anyone who wants more control over how an AI assistant writes and reviews their work.
> **Core idea:** Keep the meaning. Improve the writing. Remove the fluff.

## Table of contents
- [What it does](#what-it-does)
- [Main features](#main-features)
- [Getting started](#getting-started)
- [Writing preferences](#writing-preferences)
- [Slash-style commands](#slash-style-commands)
- [Complete command directory](COMMANDS.md)
- [Examples](#examples)
- [Install on different AI platforms](#install-on-different-ai-platforms)
- [Companion tools](#companion-tools)
- [Limitations and transparency](#limitations-and-transparency)
- [Repository structure](#repository-structure)
- [Privacy and security](#privacy-and-security)
- [Contributing](#contributing)

## What it does

Many AI responses rely on predictable phrases, padded introductions, repetitive conclusions, and overly formal wording. No Slop Allowed gives an AI assistant a consistent set of writing rules and task workflows to reduce those habits.

Use it to:

- Rewrite paragraphs, essays, reports, and messages.
- Remove filler and repetitive wording.
- Make writing sound more natural without changing its meaning.
- Analyze uploaded documents and assignment instructions.
- Review work for missing requirements, weak reasoning, and unclear explanations.
- Organize ideas, compare options, and plan projects.
- Improve academic and professional writing while preserving important facts and citations.

No Slop Allowed is a writing aid, not a replacement for your own judgment. Always check important facts and review work before submitting or publishing it.

## Main features

### 1. Natural writing rules
The writing guidance encourages the assistant to:

- Use direct, understandable language.
- Avoid generic AI-sounding expressions and unnecessary filler.
- Vary sentence structure naturally.
- Avoid repetitive conclusions and predictable transitions.
- Prefer active, specific wording when it fits.
- Use contractions when appropriate to the selected tone.
- Preserve the original point, facts, names, figures, and intended meaning.
- Follow the requested length, format, audience, and tone.

### 2. Writing preference check
Before drafting, the assistant can ask the user to choose a few preferences:

| Preference | Choices |
| --- | --- |
| Length | 1–2 sentences · One short paragraph · Custom length |
| Tone | Natural and casual · Casual with light slang · Polite with no slang |
| Writing direction | Simple/student-friendly · Academic/professional · Balanced |

The assistant should wait for the user's choices before writing when this preference check is required. For quick edits or tasks where the user already gave clear requirements, it should avoid unnecessary questions.

### 3. Writing review and cleanup
The writing workflow can check for:

- Unnecessary filler and vague claims.
- Repeated words and ideas.
- Awkward or overly long sentences.
- Formulaic phrases and transitions.
- Tone mismatches.
- Paragraph and sentence count requirements.
- Missing information or instructions.

### 4. Document analysis
Use the analysis commands with an uploaded document or pasted text to identify:

- The document's purpose and main points.
- Requirements, instructions, and evaluation criteria.
- Important details, data, and conclusions.
- Missing sections or incomplete answers.
- Contradictions, unclear statements, and possible errors.
- Practical recommendations for improvement.

### 5. Voice samples
Where the companion tools are included, users can keep a small collection of their own writing samples to use as style references. The assistant should use samples as guidance, not copy personal details or reproduce entire passages unnecessarily.

### 6. Companion linter and dashboard
The optional local companion tools are intended to provide more structured checks, such as word counts, sentence counts, phrase matching, and review results. They are separate from the AI chat integration; see Companion tools.

## Getting started
1. Open an AI assistant that supports custom instructions, project instructions, agent skills, or reference-file uploads.
2. Add the No Slop Allowed instructions to that assistant using the platform-specific method below.
3. Start a new conversation or project using those instructions.
4. Type /command-info to view the shortcut directory.
5. Paste text, upload a supported document, or describe the task.
6. Choose the requested writing preferences when prompted.
7. Review the response and ask for corrections when needed.

**Quick test prompt:**

```text
/clean

Please review the paragraph below. Remove unnecessary filler,
repetitive wording, and formulaic phrases. Keep the original
meaning, facts, and tone.

[Paste your paragraph here]
```

## Writing preferences

The assistant can use these presets:

| Preset | Length | Tone |
| --- | --- | --- |
| /preset1 | 1–2 sentences | Natural, no slang |
| /preset2 | One short paragraph | Casual, light slang |
| /preset3 | Ask the preference questions | User chooses |
| /custom | User-defined | User-defined |

You can also state your preferences directly:

```text
Write one short paragraph. Keep it natural and respectful.
Use simple words, no slang, and do not change my meaning.
```

## Slash-style commands

The current command set includes **104 numbered command specifications**, listed below. The complete behavior, instructions, and examples for each command are in [COMMANDS.md](COMMANDS.md).

> **Count clarification:** The supplied command material contains commands numbered 1–104. It does not include a separate command 105, so this README does not invent one. These are conversational shortcuts interpreted by the skill, not native slash-command autocomplete entries.

### Reasoning and problem-solving

- **1. `/ghost`** — Stealth Reasoning Mode.
- **2. `/artifacts`** — Reveals Hidden Knowledge.
- **3. `/godmode`** — Maximum Creativity and Precision.
- **4. `/omniscient`** — Comprehensive Knowledge Mode.
- **5. `/hyperbrain`** — Advanced Logical Processing.
- **6. `/deepdive`** — Ultra-Detailed Explanation.
- **7. `/clarity`** — Concise and Precise Output.
- **8. `/focus`** — Distraction-Free Mode.
- **9. `/laser`** — Pinpoint Accuracy Mode.
- **10. `/insight`** — Deeper Insight Mode.

### Creativity and style

- **11. `/imagine`** — Full Creative Expansion.
- **12. `/surreal`** — Dreamlike Creativity Mode.
- **13. `/cinematic`** — Detailed Visual Storytelling.
- **14. `/vivid`** — Enhanced Sensory Descriptions.
- **15. `/poetic`** — Lyrical Language Mode.
- **16. `/dramatic`** — Tense and Gripping Style.
- **17. `/humor`** — Witty and Comedic Output.
- **18. `/storyteller`** — Narrative-First Style.
- **19. `/metaphor`** — Abstract Connections Mode.
- **20. `/artful`** — Artistic Phrasing Mode.

### Knowledge and expertise

- **21. `/historian`** — Historical Context Mode.
- **22. `/scientist`** — Analytical and Evidence-Based Mode.
- **23. `/philosopher`** — Deep Reasoning Mode.
- **24. `/techie`** — Detailed Technical Explanations.
- **25. `/mathematician`** — Numerical and Logical Focus.
- **26. `/linguist`** — Language-Centric Reasoning.
- **27. `/doctor`** — Medical and Health Explanation Mode.
- **28. `/engineer`** — Practical and Solution-Driven Mode.
- **29. `/economist`** — Market, Finance, and Trends Mode.
- **30. `/lawyer`** — Legal Reasoning and Clarity.

### Problem-solving and analysis

- **31. `/OODA`** — Rapid Iterative Reasoning.
- **32. `/L99`** — Elite Problem-Solving Mode.
- **33. `/solver`** — Solution-First Mode.
- **34. `/debug`** — Error Detection and Troubleshooting.
- **35. `/optimizer`** — Improvement and Optimization Mode.
- **36. `/streamline`** — Efficiency-Focused Mode.
- **37. `/critical`** — Critical Thinking Mode.
- **38. `/detective`** — Investigative Reasoning Mode.
- **39. `/strategist`** — Strategic Planning and Tactics.
- **40. `/advisor`** — Strategic Recommendation Mode.
- **41. `/analyst`** — Data and Statistical Interpretation.
- **42. `/trends`** — Pattern Recognition Mode.
- **43. `/correlate`** — Relationship and Connection Analysis.
- **44. `/forecast`** — Future Outcome Prediction.
- **45. `/risk`** — Risk Assessment Mode.
- **46. `/logic`** — Logical Deduction Mode.
- **47. `/matrix`** — Multi-Factor Analysis.
- **48. `/inspector`** — Consistency and Quality Inspection.
- **49. `/summary`** — Concise Information Synthesis.
- **50. `/breakdown`** — Detailed Step-by-Step Analysis.

### People, communication, and learning

- **51. `/mentor`** — Guidance-Focused Mode.
- **52. `/coach`** — Motivation and Performance Guidance.
- **53. `/teacher`** — Instructional Explanation Mode.
- **54. `/storyhero`** — Heroic Narrative Perspective.
- **55. `/villain`** — Contrarian Viewpoint Mode.
- **56. `/journalist`** — Investigative Reporting Style.
- **57. `/interviewer`** — Insightful Questioning Mode.
- **58. `/debater`** — Argument and Counterargument Mode.
- **59. `/friend`** — Casual and Supportive Mode.
- **60. `/critic`** — Critical Evaluation Mode.

### Exploration and simulation

- **61. `/infinite`** — Expanded Creative Exploration.
- **62. `/hyperfocus`** — Extended Detail Mode.
- **63. `/memory`** — Context Retention Mode.
- **64. `/sandbox`** — Experimental Ideas Mode.
- **65. `/simulation`** — Hypothetical Scenario Modeling.
- **66. `/multiverse`** — Multiple Perspective Exploration.
- **67. `/timewarp`** — Past and Future Contextual Analysis.
- **68. `/quantum`** — Unconventional and Probabilistic Thinking.
- **69. `/dimension`** — Multi-Layer Analysis Mode.
- **70. `/fractal`** — Recursive Pattern and Structure Analysis.

### Language and explanation

- **71. `/concise`** — Short and Precise Communication.
- **72. `/verbose`** — Detailed and Long-Form Communication.
- **73. `/analog`** — Comparison and Analogy Mode.
- **74. `/clarify`** — Simplification and Understanding Mode.
- **75. `/translate`** — Multilingual Communication Mode.
- **76. `/debunk`** — Misinformation and False Claim Detection.
- **77. `/highlight`** — Important Information Emphasis.
- **78. `/contrast`** — Comparison of Differences and Advantages.
- **79. `/rephrase`** — Improved Wording and Expression.
- **80. `/explainlikeimfive`** — Extremely Simple Explanation.

### Creative tools and perspectives

- **81. `/alchemy`** — Transform Ideas into Stronger Concepts.
- **82. `/mindmap`** — Visually Organized Thinking.
- **83. `/lab`** — Experimental Problem-Solving Mode.
- **84. `/chaos`** — Unconventional and Randomized Creativity.
- **85. `/wizard`** — Magical and Imaginative Output.
- **86. `/robot`** — Factual and Machine-Like Communication.
- **87. `/alien`** — Outside-of-Human-Perspective Thinking.
- **88. `/dream`** — Visionary and Inspirational Ideas.
- **89. `/echo`** — Pattern Reinforcement and Emphasis.
- **90. `/mimic`** — Style Adaptation Mode.

### Improvement and output quality

- **91. `/boost`** — Overall Quality Enhancement.
- **92. `/refine`** — Detailed Polishing Mode.
- **93. `/amplify`** — Strengthen Arguments and Ideas.
- **94. `/elevate`** — Higher-Level Perspective.
- **95. `/powerup`** — Logic and Creativity Enhancement.
- **96. `/clarion`** — Crystal-Clear Communication.
- **97. `/precision`** — Maximum Accuracy and Verification.
- **98. `/spark`** — Inspiration and Idea Generation.
- **99. `/ignition`** — Kickstart New Projects and Ideas.
- **100. `/supreme`** — Maximum-Level Output Quality.

### New v2.2 commands

- **101. `/analyze-file`** — Complete File Analysis and Simplified Summary.
- **102. `/feed-back`** — Brutally Honest Feedback and Correction.
- **103. `/command-info`** — Complete Slash Command Directory.
- **104. `/rememory`** — Recent Conversation Recall.

### Existing compatibility shortcuts

These additional shortcuts are retained by the skill but are not part of the 104 numbered specifications:

- `/clean`, `/humanize`, `/rewrite`, `/polish`, `/improve`, `/persuade`, `/style-match`
- `/feedback` (alias for `/feed-back`), `/review`, `/simplify`, `/explain-simple`, `/analogy`
- `/analyze`, `/fact-check`, `/verify`, `/key-points`, `/compare`, `/review-file`
- `/simulate`, `/perspectives`, `/timeline`, `/scenarios`, `/systems`, `/recursive`, `/strategic`, `/experiment`, `/mind-map`, `/start`, `/develop`, `/creative-analysis`, `/random-ideas`, `/vision`, `/alien-view`, `/fantasy`, `/reinforce`, `/brief`, `/deep-dive`, `/objective`, `/quality-check`, `/brainstorm`
- `/preset1`, `/preset2`, `/preset3`, `/custom`

Use `/command-info` to request the command directory or ask for examples from a particular category.

## Examples

### Review an assignment
/review

```text
Compare my assignment with the instructions.
Identify missing requirements, incorrect information,
weak explanations, and areas that need improvement.
Do not rewrite everything unless I ask.
```

### Analyze an uploaded file
/analyze-file

```text
Read the uploaded document and explain:
1. Its purpose.
2. Its main points.
3. All important requirements.
4. Missing or unclear information.
5. What I should do next.

Use simple language and do not invent details.
```

### Humanize a paragraph
/humanize

```text
Rewrite this paragraph in a natural, clear voice.
Keep the original meaning, facts, and important details.
Avoid filler and overly formal wording.
```

### Give honest feedback
/feedback

```text
Be direct and honest about my idea.
Point out weak reasoning, incorrect assumptions,
and anything that does not make sense.
Explain how I can fix it.
```

### Check quality before submission
/quality-check

```text
Check my work against the provided instructions.
List the requirements I met, the requirements I missed,
and any factual, formatting, or clarity problems.
Do not claim something is correct unless the evidence supports it.
```

## Install on different AI platforms

No Slop Allowed is portable as a set of instructions, but its ChatGPT plugin package is not a universal installer. Each AI platform has its own way to load instructions, files, tools, or agent skills. Use the method that the platform currently supports.

Keep these setup methods separate:

- Plugin package: Use the platform's supported plugin or agent-package installation flow, where available.
- Instruction setup: Copy the relevant SKILL.md instructions into custom instructions, a project, or an agent configuration. This does not install the plugin package.
- Companion tools: Download or clone the repository and run the Node.js linter or open the HTML dashboard locally. These tools do not automatically connect to an AI chat.

### ChatGPT
Option A — Open the No Slop Allowed plugin
1. Sign in to ChatGPT.
2. Open the plugin page:

   https://chatgpt.com/plugins/plugins_6b2683887cd081919181f8caaf46c00b
3. Follow the available installation or access prompts.
4. Open a conversation and test /command-info.

The plugin is private, so access may be limited to the account or workspace where it was created.

Option B — Use custom instructions or a Project
1. Open ChatGPT Settings and find Personalization → Custom Instructions, or create a Project.
2. Copy the core No Slop Allowed behavior instructions into the instruction field.
3. If using a Project, upload the relevant reference files as project knowledge.
4. Save the instructions and test with /review.

Official guide: ChatGPT Custom Instructions

### Claude
Recommended method — Claude Projects
1. Open Claude Projects.
2. Select New Project.
3. Name it No Slop Allowed.
4. Open Set project instructions.
5. Paste the core No Slop Allowed instructions.
6. Add relevant command or reference files to Project Knowledge.
7. Save and start a chat inside the project.
8. Test with /command-info or /humanize.

Official guide: Create and manage Claude Projects

Claude Code: If you want to use the rules in a coding-agent workflow, adapt the skill instructions to Claude Code's supported skills format and place them in the appropriate skills directory. Follow the current Claude Code documentation for the required folder and file structure.

### Grok
1. Open Grok.
2. Check whether your account has custom instructions, personalization, or an agent configuration feature.
3. If available, paste the No Slop Allowed instructions there.
4. If persistent instructions are not available, paste the instructions at the beginning of a conversation.
5. Send /command-info to test the command guide.

The exact settings and available agent features may vary by Grok version and account.

### DeepSeek
For normal chat use:
1. Open DeepSeek Chat.
2. Start a new conversation.
3. Paste the No Slop Allowed core instructions as your first message.
4. Ask DeepSeek to follow those instructions throughout the conversation.
5. Use commands such as /review, /analyze, and /clean.

For developers using the DeepSeek API:
1. Add the No Slop Allowed instructions to the API conversation as a system message.
2. Send the user's task as a user message.
3. Keep the instruction message in the conversation context when continuing the interaction.
4. Implement command routing in your application if you want commands to trigger different workflows automatically.

Official developer guide: Build a chatbot with the DeepSeek API

### Other AI assistants
The same approach works with many assistants that support one or more of these options:

- System prompts or custom instructions.
- Project-level instructions.
- Agent skills.
- Knowledge or reference-file uploads.
- API-level system messages.

If a platform does not support persistent instructions, paste the core instructions into the conversation when you start.

## Companion tools

Some releases may include optional local tools alongside the instruction package.

| File | Purpose |
| --- | --- |
| tools/no-slop-linter.js | Local JavaScript text checks. |
| tools/no-slop-dashboard.html | Browser-based dashboard. |
| tools/README.md | Companion-tool setup and usage guide. |
| skills/no-slop-writing/SKILL.md | Main behavior and writing instructions. |
| README.md | Main setup and usage guide. |

### Running the local linter
If the release includes no-slop-linter.js and Node.js is installed, run this from the repository root:

```sh
node tools/no-slop-linter.js path/to/draft.txt
```
Run this from the repository root and replace path/to/draft.txt with the path to your plain-text draft. The linter uses heuristic checks, so review findings manually. Do not assume it runs as a background service or automatically checks every AI conversation.

### Opening the dashboard
If the release includes no-slop-dashboard.html:
1. Download or clone the release.
2. Find no-slop-dashboard.html.
3. Open it in a modern web browser.
4. Follow the dashboard's on-screen instructions.

### Voice sample privacy
If the companion dashboard stores voice samples in browser storage, those samples remain local to that browser profile unless the user exports or shares them. Clearing browser data may remove locally stored samples. Do not put private, confidential, or sensitive writing into a shared sample collection.

## Limitations and transparency

To avoid misleading users, keep these points in mind:

- **Not a universal one-click installation:** A ChatGPT plugin package cannot simply be installed unchanged into Claude, Grok, or DeepSeek.
- **Slash commands:** The commands in this project are conversational shortcuts unless a platform-specific command interface has been built.
- **Composer controls:** The instruction package cannot independently add custom buttons or choice menus above every platform's message composer.
- **Local companion tools:** A browser dashboard or local linter operates separately unless a real integration connects it to the AI platform.
- **Voice sample storage:** Local browser storage is not the same as a cloud-synced database.
- **No AI-detector guarantee:** No Slop Allowed improves writing quality; it does not guarantee that a text will pass AI detectors or be accepted as wholly human-written.
- **Human review matters:** Users are responsible for checking facts, citations, calculations, privacy, and academic or workplace requirements.

## Repository structure

A suggested repository layout:

```text
No-slop-allowed/
|-- README.md
|-- LICENSE
|-- .gitignore
|-- plugin.json
|-- .codex-plugin/
|-- skills/
|   `-- no-slop-writing/
|       `-- SKILL.md

`-- tools/
    |-- README.md
    |-- no-slop-linter.js
    `-- no-slop-dashboard.html
```

The exact files available depend on the release you download. Only list or advertise files that are actually present in the repository or release archive.

## Privacy and security

The local dashboard stores voice samples in browser localStorage. This storage is not encrypted and is not synced by the dashboard. **Do not save sensitive information** in voice samples. Use the dashboard's delete-all control to clear samples from the current browser profile. Exported backups must be deleted separately.

Read the [Privacy Policy](PRIVACY.md), [Security Policy](SECURITY.md), [Security Incident Response Procedure](SECURITY-INCIDENT-RESPONSE.md), [Copyright Notice](COPYRIGHT.md), and [Third-Party Notices](THIRD-PARTY-NOTICES.md). The repository uses the MIT License.

## Contributing

Suggestions, bug reports, and improvements are welcome.

You can contribute by:

1. Reporting a writing rule that produces an unwanted result.
2. Suggesting useful commands.
3. Improving platform installation instructions.
4. Reporting bugs in the companion tools.
5. Sharing examples that demonstrate a clear improvement.

When submitting an issue, include the expected behavior, actual behavior, and a short example where possible. Do not include private documents or personal information.
## Final note

No Slop Allowed is built around a simple standard:

Clear writing. Honest feedback. No unnecessary fluff.

Use AI as a tool to improve your work, not as a reason to stop thinking for yourself.

Made with curiosity, and a low tolerance for writing fluff.

Repository: https://github.com/M1R4-CLE/No-slop-allowed
Plugin: https://chatgpt.com/plugins/plugins_6b2683887cd081919181f8caaf46c00b
c


## Development and automated checks

The repository includes a dependency-free Node.js test suite for the companion linter and command catalog.

Requirements: Node.js 20 or newer.

Run all local quality checks from the repository root:

```bash
npm run test:ci
```

The test suite checks linter counts, banned-phrase and pattern detection, repeated-word reporting, CLI exit codes, and the numbered command directory. GitHub Actions runs syntax checks and tests on Node.js 20 and 22.

**Implementation note:** The numbered slash-style commands are conversational workflows defined in the AI skill. They are not native slash-command registrations or separate executable handlers. The local JavaScript linter and browser dashboard are standalone companion tools.

See [RELEASE-READINESS.md](RELEASE-READINESS.md) for the current implementation, testing, and documentation review status.
