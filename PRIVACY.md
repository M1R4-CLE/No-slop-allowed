# Privacy Policy

**Project:** No Slop Allowed  
**Last updated:** 20 December 2026

This policy explains what the No Slop Allowed repository and its optional local companion tools do with information. It is written for the source code currently maintained in this repository. It does not replace the privacy policies of ChatGPT, GitHub, or any other AI platform where users choose to install or use these instructions.

## 1. Who operates this project

No Slop Allowed is maintained by the project owner identified in the repository and plugin metadata. For privacy questions, use the repository's public issue tracker: https://github.com/M1R4-CLE/No-slop-allowed/issues. Do not post personal, confidential, or sensitive information in a public issue.

## 2. Information the project may handle

- **Draft text:** Text a user pastes into the local dashboard is processed in the browser tab for word counts and rule checks.
- **Voice samples:** If the voice-sample feature is used, sample labels, text, and creation timestamps are stored in the browser's localStorage on that device and browser profile.
- **Imported and exported backups:** The dashboard reads a JSON file selected by the user and can export the local sample library as a JSON file.
- **Repository contributions:** GitHub may process account details, commits, issues, pull requests, and other activity when users interact with the public repository.
- **AI platform conversations:** When users use No Slop Allowed instructions inside ChatGPT or another AI service, that platform processes conversation data under its own terms and privacy policy.

## 3. Local storage and transmission

The standalone dashboard is designed to keep its voice-sample library in browser localStorage. The inspected dashboard source contains no remote API upload or analytics endpoint for that library. LocalStorage is not encrypted by this project. Anyone with access to the same browser profile, or code running with access to the same origin, may be able to read it.

The dashboard does not sync samples between devices. Exporting a backup creates a file under the user's control. A user who imports, exports, copies, uploads, or shares a file is responsible for where that file goes.

The local linter processes a file supplied to it on the user's machine. It is not a hosted service.

## 4. Sensitive information warning

**Do not save passwords, authentication tokens, government identifiers, financial account details, medical records, private messages, confidential work or school documents, or other sensitive personal information as voice samples.** Use short, non-sensitive writing examples that you own or are authorized to use.

Do not put sensitive information into public GitHub issues, commits, or pull requests. Be careful when uploading text to an AI platform because that platform's own data handling rules apply.

## 5. Purpose and legal basis

Local text checks and optional voice samples exist to help users review writing and preserve their own writing-style examples. The project does not need voice samples to run its basic instruction set or linter. Users can choose not to use the sample library.

Where privacy laws apply, the person operating a deployment or service may have additional obligations depending on the actual purpose, means, location, and scale of processing. This repository policy is not a legal determination that every use is compliant with every privacy law.

## 6. Retention and deletion

Voice samples remain in localStorage until the user deletes them, clears the relevant browser storage, or removes the browser profile. Exported JSON backups remain wherever the user saves or copies them and must be deleted separately. Deleting a sample from the dashboard does not delete exported copies, browser backups, screenshots, or copies shared elsewhere.

Repository content and Git history may remain available after a file is changed or deleted. Contact GitHub for platform-level account and repository data controls.

## 7. Security

The project aims to minimize collection and keep optional sample data on the user's device. However, browser localStorage is not a secure vault. Users should keep their browser and operating system updated, protect access to their device, avoid shared browser profiles, and avoid storing sensitive information.

If a security incident involving this project is suspected, follow [SECURITY-INCIDENT-RESPONSE.md](SECURITY-INCIDENT-RESPONSE.md).

## 8. Third-party services

The project may be distributed through GitHub and used with third-party AI platforms. Those services operate under their own privacy notices and terms. No Slop Allowed does not control their retention, training, security, or access practices.

See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) for project dependency and attribution notes.

## 9. Children's information

The project is not designed to collect personal information from children. Do not submit or store a child's personal information in the dashboard, public repository, or AI platform unless you have appropriate authority and have reviewed the relevant platform rules and legal requirements.

## 10. Changes

This policy may be updated when the code or data practices change. The date at the top identifies the latest revision. Material changes should be recorded in the repository's release notes.

## 11. Scope and limitations

This policy describes the inspected open-source repository and its local companion tools. It does not govern independent forks, modified copies, third-party integrations, or the privacy practices of the platform hosting an AI conversation. The source should be re-audited whenever new network, storage, telemetry, or account features are added.
