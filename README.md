# CivicPay property tax demo

A static, front-end-only demonstration of a property tax payment journey. Serve this folder with any static web server and open `index.html`. Use the sample account `DEMO-2048` and postal code `00000`.

## What this demo does

- Validates a fictional account and postal code in the browser.
- Shows a sample balance, review screen, and simulated confirmation.
- Does not connect to a tax database, accept payment details, or process a payment.
- Keeps all sample data in `app.js`; no user data is sent to a server.

## Before any real government use

This prototype is not government-affiliated or production-ready, and it does not establish compliance with any law, policy, or government standard. Requirements depend on the authority and jurisdiction. A real service needs, at minimum:

- Confirmed jurisdictional rules, tax calculations, notices, deadlines, appeals, records-retention, and privacy requirements.
- A security and privacy threat assessment, secure server-side authorization, audit logging, monitoring, incident response, and an independent assessment against the applicable government security baseline.
- An approved payment service provider; payment data should be handled by its hosted/tokenized flow, not this front end. Never store card verification codes.
- Accessible design and testing against the authority’s required standard (for example WCAG 2.2 AA where applicable), including assistive-technology and manual keyboard testing.
- Identity and account-recovery controls, data minimization, encryption in transit and at rest, operational support, and a tested disaster-recovery plan.
- Legal, security, accessibility, and tax-authority review before launch.

The sample address, currency, account, and amount are illustrative placeholders only.

## AI assistance

This demo was created with assistance from GitHub Copilot, an AI coding assistant. The project maintainer is responsible for reviewing and validating the code before use.
