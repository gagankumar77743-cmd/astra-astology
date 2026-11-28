# ASTRA — Astrology Website

A responsive, premium dark-navy and gold astrology website starter for GitHub Pages.

## Files
- `index.html` — website sections and login/signup modal
- `style.css` — responsive styling
- `script.js` — menu, modal, demo signup/login and contact form
- `assets/` — place your own photos here if you want to use local images

## Preview locally
Open `index.html` in a browser. Internet is needed for Google Fonts and the remote Unsplash photos.

## Publish with GitHub Pages
1. Create a GitHub repository named `astra-astrology` (or any name you like).
2. Upload `index.html`, `style.css`, `script.js`, and the `assets` folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then Save.
6. Wait for GitHub Pages to publish the website.

## Before launch
- Enquiry form is configured to send submissions to `rameshvastu77@gmail.com` using FormSubmit. On the first test submission, FormSubmit may send an activation email to that inbox; open it and approve the form before live enquiries can arrive. Check spam if it is not in the inbox.
- Add your real astrologer photos and replace the Unsplash image URLs in `index.html` and `style.css`.
- Update service descriptions, contact details, privacy policy and terms to match the real business.
- Add a WhatsApp booking link once the business WhatsApp number is known.

## Important authentication note
The included signup/login is a **front-end demonstration only**. It stores demo credentials in the visitor's browser using localStorage and is not secure. GitHub Pages is static hosting and cannot securely create accounts, authenticate users, reset passwords, or store customer data. Before accepting real customers, connect a proper authentication backend such as Firebase Authentication or Supabase Auth, configure security rules, and publish a privacy policy. Do not collect real passwords with this demo.
