# FORM — Creative Digital Agency

A commercial-facing digital agency website for web design and development, software design and development, UI/UX, graphic design and branding, video editing and motion design, and AI automation.

**Production:** https://form-creative-portfolio.vercel.app/

## Features
- Original WebGL motion, steel blue, orange, charcoal, black and ivory visual system and native scroll-linked discipline panels.
- Six dedicated service pages, selected work with clearly labelled original concepts, studio, approach and contact pages.
- Page-specific SEO metadata, canonical URLs, structured data, sitemap, robots and PNG social preview.
- Responsive navigation, reduced-motion handling and local brief fallback.
- Vercel serverless inquiry endpoint with validated email delivery configuration.

## Development
Serve static pages from the root with `python -m http.server 8000`. For the inquiry API, use `vercel dev` with the project environment configured. No build framework is required.

## Inquiry configuration
Set `RESEND_API_KEY`, `FORM_FROM_EMAIL` (verified sender) and `FORM_TO_EMAIL` (agency recipient) as protected Vercel production environment variables. Redeploy. Without these, online sending is intentionally disabled and the brief can be downloaded or copied. Configure rate limiting/bot protection before advertising the form. Never commit credentials. Real business email/WhatsApp links, testimonials and client case studies require verified agency information.

## Analytics and SEO
Enable Vercel Web Analytics in the project and set `FORM_ANALYTICS_ENABLED=true` to enable the optional client integration. Inquiry conversion events contain no submitted personal information. Verify the production URL in Google Search Console and submit `/sitemap.xml`. If a custom domain is adopted, update all canonical URLs, schema and sitemap consistently. Run Lighthouse and real-device checks before a commercial launch.

## Branch and deployment
`agency-brand-launch` is the agency update branch. `main` is deliberately untouched. Deploy the reviewed branch through the Personal Vercel project. No client claims or testimonials are fabricated.

## Visual direction
The agency branch retains the original native scroll-driven discipline stack, masked editorial typography and footer illumination. The six-service directory adds a shared responsive procedural scene instead of one renderer per row. Pointer and focus select a service; the scene transitions with damped interpolation. All artwork is original; no reference-site images, logos, names, or video assets are imported. The palette is `#0B0B0B`, `#303030`, `#617D95`, `#FF744B`, `#EFEFED`, `#F5F5F3`, and ivory `#F4F2E9`. Browser visual and performance checks remain required.
