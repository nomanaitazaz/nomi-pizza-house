# Nomi Pizza House

A software engineering portfolio project exploring how a restaurant can take a WhatsApp order while keeping final approval with the owner.

**Status** · Sandbox prototype. Customer notification delivery after an owner decision and production deployment remain pending.

## Try the business rules

With Node.js 18 or newer, run `node test.js` in this folder. No packages, credentials or network access required. Expected output is `12 assertions passed`.

This repository contains an independent JavaScript example of selected workflow rules and three cropped screenshots from n8n. The example uses dummy data. It does not include the original workflow exports or connect to WhatsApp, Gemini or a database. The owner flag is a test fixture. Never trust a client-supplied flag for authentication.

## Customer flow

![Customer workflow in n8n](images/customer.png)

Gemini handles English and Roman Urdu conversations. The workflow reads conversation memory and parses order details. A price inquiry should leave the order unchanged. Customer approval requires a complete, unchanged summary. One small pizza at Rs. 800 plus two large pizzas at Rs. 1,800 each and a single Rs. 150 delivery fee comes to Rs. 4,550.

## Owner flow

![First owner decision with sending disabled](images/owner.png)

The owner workflow checks the sender, parses the command and looks up an order awaiting owner approval. Only an owner decision can move it to Accepted or Rejected.

![Repeat command stops at the lookup](images/repeat.png)

See [test notes](TESTS.md) for evidence and limits.
