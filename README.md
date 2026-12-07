# ClinicFlow AI

A responsive, static landing page and product concept for a WhatsApp-first patient assistant for independent clinics.

## Run locally

Open `index.html` in a browser. There is no build step or dependency installation.

## Publish free with GitHub Pages

1. Create a public repository and add these files.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. GitHub Pages will show the public site URL when deployment finishes.

## Demo behavior

- The mobile navigation opens and closes.
- The enquiry form shows a local demo confirmation. It does not submit or store the entered details.
- The appointment chat is a visual prototype, not a connected WhatsApp bot.
- Google sign-in uses the supplied OAuth web client ID and displays profile claims for the current page session only. No token or profile is stored or sent to a server.

## Before real clinic use

This static site does not connect to WhatsApp, a calendar, an AI model, or a patient database. Add an approved backend and clinic-reviewed workflows before offering live patient messaging. Keep medical advice and diagnosis with qualified clinicians, use explicit human handoff, and complete privacy, consent, and security reviews for any real patient data.

Pricing on the page is an illustrative starting point, not a binding offer. Messaging, provider fees, and taxes may be extra.

The browser-only Google sign-in is not access control. A production app must verify Google ID tokens server-side and enforce authorization on its backend. In Google Cloud Console, add `https://dhyanrajbangera.github.io` as an authorized JavaScript origin for the OAuth web client. Use a backend for production redirect URIs.
