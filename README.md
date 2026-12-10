# Dashmize Regulatory frontend
Upload the contents of this folder to the GitHub Pages publishing root. Custom domain: reg.dashmize.in. For local review use `python -m http.server 8000` from this directory.

Edit js/config.js for public Supabase settings, js/billing-config.js for displayed course prices, js/catalog.js for catalogue, css/workspace-billing.css for workspace and billing. Existing modules are separated by script; legacy embedded images remain in app/auth-visual scripts.

Backend required: billing-history, billing-quote, billing-create-order, billing-verify, billing-invoice, marketing-enquiry Supabase Edge Functions. Validate identity, prices, coupons, tax and Razorpay signatures server-side; verify captured payment and webhook idempotency before granting access. Store invoices privately and issue short-lived authorized URLs. Marketing enquiry must validate consent, rate-limit and deliver to marketing@dashmize.in. No live credentials included. Recurring mandates, refunds, notifications and invoice generation are backend work.

Production local review bypass disabled. Existing auth, notification and course data require Supabase. Submit sitemap in Google Search Console after DNS and HTTPS setup. Sitelinks are not guaranteed.
