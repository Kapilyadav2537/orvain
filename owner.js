/* Site data for the Orvain sales website. Edit only this file.
   - product: the product name used across every page and the WhatsApp message.
     (Page titles and meta tags also say the name; see README "Renaming".)
   - Any value left as '' keeps its [PLACEHOLDER] visible on the site, so you can
     see what is still undecided before going live. */
window.SITE = {
  // Product and pricing
  product: 'Orvain',
  priceMonthly: 499,          // ₹ per month
  priceYearly: 4999,          // ₹ per year

  // Pricing choices
  freeUntil: '1 March 2027',  // early gyms use it free until this date, then pay or it's switched off
  reminderLimit: '500',          // reminders included per month, e.g. '500'
  reminderNumber: "your gym's own",         // whose WhatsApp Business number sends reminders, e.g. "your gym's own" or "Orvain's"
  overLimit: 'extra reminders wait for the next month, or you send them by hand with one tap from your phone',              // what happens above the limit, e.g. 'Reminders pause until next month'
  setupNote: 'We set up Meta Business approval for your gym during onboarding. You need a spare SIM for the reminder number; its recharge (about ₹150–₹250 a month) is paid by you.',              // who arranges Meta Business approval and the separate SIM, and who pays for the SIM
  onlinePayments: 'available on request, set up on your own Razorpay account',         // Razorpay online payment links: e.g. 'Available on request' or 'Not offered'

  // Owner and legal details
  name: 'Kapil Yadav',
  city: 'Delhi',
  email: 'ka2537ya@gmail.com',        // public support email
  hours: 'Mon-Sat, 10 AM - 7 PM IST',
  gstin: 'Not registered',            // GSTIN, or 'Not registered' (the FAQ says "GST isn't extra" while this is 'Not registered')
  refund: "payments already made aren't refunded, but your plan keeps running until the end of the month or year you paid for", // your refund terms, one line
  whatsapp: '919013167252'            // country code + number, digits only
};
