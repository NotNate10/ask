# A little question for Violet

A cozy, mobile-friendly Christmas invitation made with plain HTML, CSS, and JavaScript.

## Open it

Open `index.html` in a browser, or publish this folder with any static web host.

## Share the happy ending

When **Yes, absolutely** is clicked, the page updates to the celebration and adds `?accepted=1` to the address. Copy the updated address to share the accepted view with anyone. After EmailJS is configured, that click also sends an email notification to the recipient configured in your EmailJS template.

The browser also remembers acceptance locally. Because this is a static site with no backend, a visitor opening the plain homepage on a different device will still see the question; use the copied accepted link for a shared view. Making the plain homepage globally show a live response would require a hosted database or other backend.

## Email notifications with EmailJS

1. Create an EmailJS account and configure an email service and template.
2. In `script.js`, replace `YOUR_SERVICE_ID`, `YOUR_TEMPLATE_ID`, and `YOUR_PUBLIC_KEY` in `emailConfig` with the IDs from your EmailJS dashboard.
3. Set the recipient email in the EmailJS template. The template can use `{{to_name}}`, `{{accepted_name}}`, `{{subject}}`, `{{message}}`, and `{{accepted_url}}`.
4. Publish the site and test the Yes button. The page shows whether the email was sent or whether configuration needs attention.

EmailJS's public key is intended for client-side use; do not put private API keys or account passwords in this website. Configure allowed origins/rate limits in the EmailJS dashboard as appropriate.
