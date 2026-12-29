# PukkaDesk sales website

Serve this directory with python3 -m http.server 8000 and open http://localhost:8000. GitHub Pages uses index.html.

## Project status

Core (₹5,999), Auto (₹7,999) and Online (₹8,999) use the same `pukkadesk-app`. These one-time prices cover different setup work, not different app builds. Auto adds Meta WhatsApp setup; Online adds Razorpay setup. Meta, Razorpay and SIM charges are separate. Rates on the site are dated Dec 29, 2026.

Launch details still needed from the owner: WhatsApp number, legal/owner name, city, support email, support hours, GSTIN (or "not registered"), and refund terms. The site marks these blanks. Until the WhatsApp number is supplied, its main button copies a walkthrough request for manual sending; it cannot open a pre-addressed chat.

The app has a trainer dashboard query that returns masked phone digits and a yes/no dues flag. The public member status lookup remains accessible by phone number alone; a member PIN or OTP is still needed for private lookup.

## Development

See [Contributing](CONTRIBUTING.md) and the [Roadmap](ROADMAP.md).
