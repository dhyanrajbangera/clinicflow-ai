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
- Google sign-in is handled by Firebase Authentication. Firebase verifies the provider credential and keeps the user's sign-in session on this browser.

## Before real clinic use

This static site does not connect to WhatsApp, a calendar, an AI model, or a patient database. Add an approved backend and clinic-reviewed workflows before offering live patient messaging. Keep medical advice and diagnosis with qualified clinicians, use explicit human handoff, and complete privacy, consent, and security reviews for any real patient data.

Pricing on the page is an illustrative starting point, not a binding offer. Messaging, provider fees, and taxes may be extra.

The Firebase Authentication login verifies identity, but this GitHub Pages site has no private backend or patient records. Treat every page and asset here as public. Protect future private data with backend authorization or Firebase Security Rules; never rely on hiding client-side screens. Firebase client configuration is public by design, while service-account keys and OAuth client secrets must stay private.

The Firebase project uses the Spark no-cost plan, with Gemini and Google Analytics disabled. Google sign-in is enabled under Firebase Authentication → Sign-in method, and `dhyanrajbangera.github.io` is listed under Authentication → Settings → Authorized domains. The selected support email may appear to users on Google's sign-in/consent screen.
