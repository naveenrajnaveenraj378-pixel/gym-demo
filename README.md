# Forge Fitness

Responsive public website for the Bengaluru gym demo. Built with React, Vite and Tailwind CSS. The editable source is in src/. Images and the WhatsApp icon are local Figma assets. Anton and Inter are bundled at build time.

## Local preview

Use Node.js 24 and run `npm ci` followed by `npm run dev`. Open the local address shown by Vite. Run `npm run build` to generate dist/ and `npm run preview` to review the production build.

## Enquiries

By default, form submissions produce an in-browser preview. The demo does not transmit or persist the form data. Copy .env.example to .env.local and set VITE_WHATSAPP_NUMBER to the gym's international number with digits only to enable chat links. With a number configured, submitting opens a WhatsApp draft containing the supplied contact details. The visitor sends the draft in WhatsApp. No database or admin dashboard is included.

The same file accepts public social profile URLs. Restart Vite or rebuild after changes. VITE_ settings are public. Before publishing, replace the sample address, hours, phone and email in src/main.jsx and confirm the demo figures in src/content.js.

## Browser tests

With Chrome installed and the demo running on http://127.0.0.1:5173 without contact settings, run `npx playwright test`. Tests cover five viewport widths, local images, navigation, plan selection, demo form, FAQs and the floating contact button.

