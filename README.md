# Orvain sales website

Serve this directory with python3 -m http.server 8000 and open http://localhost:8000. GitHub Pages uses index.html.

## Project status

Orvain is sold as one plan with every feature: ₹499/month or ₹4,999/year, with automatic WhatsApp renewal reminders included. This replaces the old one-time setup plans (Sheet, Core, Auto, Online). The old plan pages (`products.html`, `products/*.html`) now forward to `pricing.html` so shared links keep working.

The walkthrough form opens `wa.me/<number from owner.js>` with a prefilled request. Visitors review it and press Send in WhatsApp. A limited-time discount is offered to the first three clients who agree to share an honest testimonial after setup; no amount is advertised because none was supplied. Confirm the discounted quote before payment and publish testimonials only with approval.

## Site data (`owner.js`)

Everything that may change lives in `owner.js` as `window.SITE`: the product name, both prices, the open pricing choices and the owner/legal details. Any value left as `''` keeps its highlighted `[PLACEHOLDER]` on the page, so it's easy to see what is still undecided. Early gyms use it free until 1 March 2027 (`freeUntil`). Pricing choices (filled Jan 1, 2027): 500 reminders a month from the gym's own WhatsApp Business number; extra reminders wait or go by hand; Meta approval set up during onboarding, SIM recharge paid by the gym; Razorpay links on request.

### Themes

Two themes: Ocean (light) and Deep Sea (dark), as colour tokens at the top of `styles.css`. The sun/moon button in the header switches between them and remembers the choice. On a first visit the site follows the phone's light or dark setting. `boot.js` applies the theme before the page paints and turns on animations (skipped when the phone asks for reduced motion).

### Renaming

Change `product` in `owner.js`. Every visible name, the browser tab title and the WhatsApp message update from it. Search engines and link previews read the `<title>` and `og:`/`twitter:` tags before scripts run, so also run:

```
sed -i 's/Orvain/NewName/g' index.html pricing.html products.html products/*.html
```

## Development

See [Contributing](CONTRIBUTING.md) and the [Roadmap](ROADMAP.md).
