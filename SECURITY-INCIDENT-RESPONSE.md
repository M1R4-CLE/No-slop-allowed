# Security Incident Response Procedure

**Project:** No Slop Allowed  
**Last updated:** 20 December 2026

This procedure covers suspected exposure involving the repository, local companion tools, release archives, and project-controlled accounts. It is an operational checklist, not a guarantee that every incident can be contained by the maintainer alone.

## 1. Recognize and report

Treat these as possible incidents:

- An API key, password, access token, private key, or recovery code appears in a commit, issue, release, screenshot, or archive.
- Voice samples or draft text are exposed from a device or browser profile.
- A malicious or compromised dependency or release is discovered.
- An unauthorized person changes project files, releases, repository settings, or plugin access.
- A user reports unexpected network transmission or unauthorized access.

Use a private reporting channel where available. If none is configured, contact the maintainer through a trusted account channel. Do not publish exploit details or personal data in a public issue.

## 2. Triage and contain

1. Record discovery time, reporter, affected systems, and available evidence.
2. Preserve relevant logs, commit IDs, release IDs, screenshots, and timestamps. Do not include secrets in the incident record.
3. Identify whether the issue affects the public repository, plugin package, local dashboard, a user's device, or a third-party platform.
4. Pause affected releases, workflows, integrations, or access where the maintainer has authority.
5. If a credential may have been exposed, revoke or rotate it immediately at the issuing service. Deleting it from the latest file is not sufficient.
6. If local samples may be exposed, advise the affected user to secure the device and browser profile and remove exposed copies where appropriate.

## 3. Investigate scope

Determine what information or systems were involved, whether data was accessed or changed, the exposure period, likely recipients, and whether Git history, forks, caches, release archives, or exported backups contain copies. Identify whether a third-party service must lead the investigation.

Do not claim a secret is safe merely because it was deleted from the latest commit.

## 4. Assess privacy and legal duties

Identify relevant jurisdictions, data types, affected people, and the maintainer's role in processing. If personal data may be involved, promptly seek qualified privacy/legal advice and follow applicable regulator and affected-person notification requirements. Do not assume every incident triggers the same deadline or that this repository operator is automatically the controller for every third-party platform interaction.

For a Philippines-related incident, assess the Data Privacy Act of 2012, its implementing rules, and current National Privacy Commission requirements. Where mandatory notification criteria apply, the reporting deadline may be short. Verify current legal requirements rather than treating this document as legal advice.

## 5. Eradicate and recover

1. Remove malicious code or unauthorized access.
2. Rotate affected credentials and review permissions.
3. Rewrite Git history only when appropriate, coordinating with contributors because it affects clones and forks.
4. Publish a corrected release and identify affected versions.
5. Run tests and a focused security review before resuming distribution.
6. Confirm the fix and monitor for recurrence.

## 6. Notify and document

When notification is required or appropriate, explain what happened, when it was discovered, what information may be affected, what has been done, what affected people should do, and where they can ask questions.

Keep a restricted incident record with timeline, decisions, evidence references, notifications, remediation, and follow-up actions. Minimize personal data in that record.

## 7. Post-incident review

Identify the root cause, review controls, add tests or safeguards, update this procedure and the privacy policy if needed, and record lessons without exposing affected people's information.

## 8. Maintainer checklist

- [ ] Incident recorded and severity assessed
- [ ] Evidence preserved securely
- [ ] Exposure contained
- [ ] Credentials revoked or rotated, if relevant
- [ ] Scope and affected versions identified
- [ ] Privacy/legal notification duties assessed
- [ ] Affected parties notified where required
- [ ] Corrected code and release verified
- [ ] Git history, forks, archives, and backups considered
- [ ] Post-incident review completed
