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

  // Open pricing choices (leave '' until decided)
  freeUntil: '1 March 2027',  // early gyms use it free until this date, then pay or it's switched off
  reminderLimit: '',          // reminders included per month, e.g. '500'
  reminderNumber: '',         // whose WhatsApp Business number sends reminders, e.g. "your gym's own" or "Orvain's"
  overLimit: '',              // what happens above the limit, e.g. 'Reminders pause until next month'
  setupNote: '',              // who arranges Meta Business approval and the separate SIM, and who pays for the SIM
  onlinePayments: '',         // Razorpay online payment links: e.g. 'Available on request' or 'Not offered'

  // Owner and legal details
  name: 'Kapil Yadav',
  city: 'Delhi',
  email: 'ka2537ya@gmail.com',        // public support email
  hours: 'Mon-Sat, 10 AM - 7 PM IST',
  gstin: 'Not registered',            // GSTIN, or 'Not registered' (the FAQ says "GST isn't extra" while this is 'Not registered')
  refund: 'No-Refund',                // your refund terms, one line
  whatsapp: '919013167252'            // country code + number, digits only
};
