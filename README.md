# Adamawa Safe — MVP

A bilingual (Hausa/English) installable web-app prototype for preparing emergency reports.

## Included
- Hausa / English interface switch
- Emergency incident report form
- Browser GPS permission request and Google Maps link
- SMS composer using the device's SMS app and SIM plan
- Emergency call link for 112
- Locally saved police contact number (stored only on the current device)
- PWA manifest and basic offline caching

## Important limitations
1. This is an MVP, not an officially connected police dispatch system.
2. Browser websites generally cannot silently send SMS. The app opens the phone's SMS composer with a prefilled report; the user must review and tap Send. SMS delivery is not confirmed.
3. GPS usually requires HTTPS and user permission.
4. No unverified Adamawa police station numbers are preloaded. Confirm official numbers with Adamawa State Police Command before publishing them.
5. Do not rely on this app as the only emergency channel. Call 112 for immediate danger where available.

## Run locally
Use a local web server (not `file://`), for example:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`. For real phone GPS and PWA installation, deploy the files to an HTTPS host.

## Before public launch
- Get written approval / coordination from Adamawa State Police Command.
- Verify every receiving phone number and define who monitors it.
- Test SMS behavior on Android and iPhone across local networks.
- Add a secure backend, access controls, retention policy, abuse prevention and incident audit trail if reports will be stored centrally.
- Conduct security, privacy and accessibility review.


## Officer dashboard backend
1. Install Node.js 20 or newer.
2. Run `npm install` in this folder.
3. Set `ADMIN_PASSWORD` (at least 14 characters) and `SESSION_SECRET` (at least 32 random characters). See `.env.example`; do not publish real secrets.
4. Run `npm start`. Public app: `/`. Officer dashboard: `/admin`.
5. Reports submitted through the app are stored in SQLite and appear in the password-protected dashboard. SMS remains separate; the user must review and tap Send.

## Before public launch
Deploy on HTTPS with persistent storage; restrict access to authorized staff; coordinate with Adamawa State Police Command; verify official contact numbers and monitoring arrangements; establish data retention/deletion, backups, audit logs and incident response procedures. This is a pilot prototype, not an official police dispatch integration. Conduct a security and privacy review before public use.


## Role-based officer accounts (Version 3)
The dashboard supports separate accounts:
- `admin`: full access; can create/deactivate officer accounts.
- `ppro`: view reports.
- `control_room`: view reports and update report status.
- `dpo`: view reports.

The first administrator is created from `ADMIN_USERNAME` and `ADMIN_PASSWORD` environment variables on first server start. Passwords are stored as bcrypt hashes. Sign in at `/admin`; the admin can create other accounts from the Manage officers tab. Usernames must be 3–40 characters; officer passwords must be at least 12 characters.

### Setup
1. Install Node.js 20+.
2. Run `npm install`.
3. Set `ADMIN_USERNAME`, `ADMIN_PASSWORD` (14+ characters), and `SESSION_SECRET` (32+ random characters).
4. Run `npm start`.
5. Public app: `/`; Police dashboard: `/admin`.

### Access policy and launch safeguards
PPRO and DPO accounts can view reports; Control Room can view and update status; Admin manages accounts. This prototype currently shows the same report inbox to all authorized roles; it does not yet route reports to a particular division/DPO. Add division assignment and least-privilege access before operational use.
Deploy only over HTTPS, use persistent storage, keep secrets private, coordinate with Adamawa State Police Command, and complete privacy/security review. This is not an official dispatch integration and must not be relied on as the sole emergency channel.


## PPRO handover demo workflow
- Create an account with the `ppro` role and at least one `dpo` or `control_room` account.
- Submit a test report from the public home page.
- Sign in to `/admin` as PPRO. PPRO can see all incoming reports and forward each one to an active DPO or Control Room account, with an optional handover note.
- Sign in as the assigned DPO. That account sees only reports assigned to it and can update the report status.
- This is a demonstration workflow, not an official Adamawa State Police system. Use fictional test data during demonstrations.
