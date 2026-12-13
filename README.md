# Vaikunth Moksha — website

A calm, warm marketing website for Vaikunth Moksha: published funeral prices,
all faiths treated equally, a Seva Fund stated openly, and ready for the
Trestelo AI receptionist. Plain static HTML/CSS/JS — no build step, nothing
to install beyond Node (or any web server) to preview.

## Preview locally

```bash
cd vaikunth-moksha
npm start          # or: node server.js
```

Then open <http://localhost:4173> in your browser.
(You can also open `index.html` directly from disk, but the local server is
the supported way — some browsers restrict script behaviour on `file://`.)

## Change prices, phone, city — one file only

Everything editable lives in **`config.js`** at the top of this folder:
phone, WhatsApp, email, city served, address, social links, Seva Fund
amounts, package prices and inclusions, faiths, FAQs, WhatsApp messages.

After editing `config.js`, regenerate the AI knowledge files so the website
and Trestelo never disagree:

```bash
npm run knowledge   # node scripts/generate-knowledge.mjs
```

> ⚠️ The Learn articles and the homepage hero mention the price ranges in
> static text too. If you change a price in `config.js`, search the folder
> for the old figure (e.g. `15,000`) and update those mentions as well.

## Enable the Trestelo AI widget

In `config.js`:

```js
trestelo: {
  enabled: true,
  widgetId: "lb_widget_…",
  baseUrl: "https://app.dev.trestelo.com",
  theme: "light",
  launcherPosition: "bottom-right",
  title: "vaikunth-moksha",
  greeting: "Hi! How can we help you today?",
  widgetScriptUrl: "https://app.dev.trestelo.com/widget/chat-widget-embed.js"
}
```

The floating chat button opens our chat drawer, and the Trestelo widget
loads inside it. While disabled, the drawer offers WhatsApp instead —
the site always works. The mount point is the widget host inside the drawer
(`#trestelo-widget-mount`) on every page, styled in our navy and gold.

The `/knowledge` folder holds clean Markdown (`services-and-pricing.md`,
`packages.md`, `faiths-and-rituals.md`, `nri-families.md`, `how-it-works.md`,
`seva-fund.md`, `faqs.md`, `policies.md`) generated from `config.js` — ingest
these into Trestelo's Knowledge Hub.

## Lead forms

Forms use the field names an AI receptionist/CRM needs (`full_name`,
`phone_whatsapp`, `city`, `faith_community`, `need_type`,
`preferred_callback_time`, `message`, `consent`). Set `formEndpoint` in
`config.js` to your Trestelo/CRM URL to receive POSTs as JSON. While it is
empty, the form honestly opens the visitor's email app — it never pretends
a message was sent when it was not.

## Deploy

Any static hosting works — no build command:

- **Netlify:** drag this folder in, or connect the repo. Publish directory: this folder. No build command.
- **Vercel:** import the project; framework preset “Other”; output directory: this folder.
- **Any host:** upload all files preserving structure; point the domain at it;
  then update `siteUrl` in `config.js`, `robots.txt`, and `sitemap.xml`.

## Pages

Home (packages with published prices, first-hour steps, celebrate-life,
how-it-works timeline, other services, testimonials placeholder, FAQ, lead
form) · `nri.html` · `faiths.html` · `preplan.html` · `seva.html` ·
`learn.html` + 8 articles under `learn/` · `contact.html` · `resources.html`
· `privacy.html` · `terms.html` · `refund.html`.

## TODO before launch (owner)

- [ ] Real phone, WhatsApp number, email, address, city (`config.js`)
- [ ] Confirm package prices and inclusions; regenerate knowledge files
- [ ] Real domain in `config.js` (`siteUrl`), `robots.txt`, `sitemap.xml`
- [ ] Instagram/YouTube handles (`config.js`)
- [ ] Replace SVG image slots with your own warm photography (each slot is labelled with a suggested photo + size; never use crying/coffin imagery)
- [ ] Real testimonial with family permission (homepage placeholder is clearly marked sample)
- [ ] Partner names/logos (hospitals, hospices, senior living)
- [ ] Resources lists: crematoriums/burial grounds, hospitals, asthi visarjan places (`resources.html`)
- [ ] Death-certificate local office details (`learn/death-certificate.html`)
- [ ] Pre-plan fee, advance and refund amounts; lawyer review of `privacy/terms/refund.html`
- [ ] Seva Fund monthly counters (starting at 0 in `config.js`)
- [ ] Trestelo widget URL + tenant ID, and form endpoint (CRM)
- [ ] Legal line in footer (company registration wording)
