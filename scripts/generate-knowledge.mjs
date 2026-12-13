#!/usr/bin/env node
/* Generates /knowledge/*.md (for Trestelo Knowledge Hub ingestion) from ../config.js.
   Run after ANY config change:  node scripts/generate-knowledge.mjs
   The website and the knowledge base can then never disagree on price or facts. */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = readFileSync(join(root, "config.js"), "utf8");
import vm from "node:vm";
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(src, sandbox, { filename: "config.js" });
const C = sandbox.window.VM_CONFIG;
if (!C || !C.packages) { console.error("Could not read VM_CONFIG packages from config.js"); process.exit(1); }
const inr = (n) => "₹" + Number(n).toLocaleString("en-IN");
const pkgLines = C.packages.map((p) =>
  `### ${p.tier} / ${p.sanskrit} — ${p.onwards ? inr(p.priceMinInr) + " onwards" : p.priceMinInr === p.priceMaxInr ? inr(p.priceMinInr) + " fixed" : inr(p.priceMinInr) + " – " + inr(p.priceMaxInr)}${p.mostChosen ? " (Most families choose this)" : ""}\n\nWho it is for: ${p.whoFor}\n\nIncluded:\n${p.included.map((i) => `- ${i}`).join("\n")}\n\nNot included: ${p.notIncluded.join("; ")}.`).join("\n\n");
const head = `# ${C.brand} — knowledge base\n\nHelpline: open 24x7, day and night · WhatsApp: ${C.whatsappNumber} · Email: ${C.email} · Serving: ${C.cityServed}\n\n${C.atActualsNote}\n`;
const files = {
  "services-and-pricing.md": `${head}\n## Bookable services\n${C.bookableServices.map((s) => `- ${s}`).join("\n")}\n\nCremation/burial slots, officiants, hearse times and document timelines are NEVER guaranteed online; a human coordinator confirms personally and calls the family back.\n\n## Packages (published)\n${pkgLines}\n\n## Other services\nAt-need funerals, pre-planning, morgue/freezer, ritual materials and officiants, asthi visarjan, documentation and death-certificate help, condolence meetings, tribute films, newspaper obituaries, organ-donation guidance, legal/will referral partners.\n`,
  "packages.md": `${head}\n## Package details\n${pkgLines}\n\nSeva Fund: ${inr(C.sevaFund.perCaseInr)} from every Standard/Premium case, stated on the invoice.\n`,
  "faiths-and-rituals.md": `${head}\n## Faiths — each in its own vocabulary\n${C.faiths.map((f) => `### ${f.name}\nVariants: ${f.variants}\n\n- What happens: ${f.happens}\n- Typical timing: ${f.timing}\n- Who leads: ${f.leads}\n- After the funeral: ${f.after}\n- We arrange: ${f.weArrange}`).join("\n\n")}\n\nRule: the family's custom comes first. Ask, never assume. Never impose one faith's words or rituals on another.\nCommunities served: ${C.communities.join(", ")}.\n`,
  "nri-families.md": `${head}\n## For NRI families (Toronto, Gulf, UK, US)\n- Freezer hold while family travels\n- Private livestream (Standard/Premium, with consent) + photos of arrangements\n- Coordinator in family's time zone; slots confirmed personally, family called back\n- Itemised bill with receipts; payment from abroad accepted; published prices, no surge\n- Asthi visarjan and aftercare days (chautha/terahvi, bhog, chehlum, uthamna, 30th-day memorial) arranged and streamed\n- Pre-registration of parents: small refundable deposit only (no large prepayment), funeral paid when needed\n- Repatriation consultation available\n`,
  "how-it-works.md": `${head}\n## Timeline\n1. First 1 hour: call, coordinator assigned, faith/custom noted, bookings begin.\n2. Cremation/burial day: slot, officiant, hearse confirmed personally by coordinator.\n3. Days 1-13: asthi collection, chautha (4th), terahvi (13th), bhog, chehlum, uthamna or 30th-day memorial per faith.\n4. Documents: death-certificate guidance step by step.\n5. Annual remembrance.\n\nMedico-legal cases need police/post-mortem clearance first; we support the family through it.\n`,
  "seva-fund.md": `${head}\n## Seva Fund model\n- Vaikunth Moksha Pvt. Ltd. is the professional business.\n- ${inr(C.sevaFund.perCaseInr)} from every Standard/Premium case goes to the Vaikunth Moksha Seva Fund, stated openly on the invoice: "Your case helps fund a dignified farewell for a family who cannot afford one."\n- Free basic farewell for families in dire need, verified simply via hospital/RWA/officiant referral; same coordinator, same dignity.\n- Sponsor a Farewell: about ${inr(C.sevaFund.sponsorFarewellInr)} for a full basic farewell, in memory of a parent.\n- Monthly transparency: cases funded and amount spent are published (current placeholders in config.js).\n- Money is never mixed invisibly; charity is open, stated and separate.\n`,
  "faqs.md": `${head}\n## Frequently asked questions\n${C.faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}\n`,
  "policies.md": `${head}\n## Policies (see /privacy.html, /terms.html, /refund.html on the website)\n- Advance/refund: see refund.html (draft until owner confirms amounts).\n- Slot confirmation: never guaranteed online; human coordinator confirms personally and calls back.\n- Medico-legal: accident/unnatural death needs police and post-mortem clearance first.\n- Photo/livestream: only with family consent; livestream links are private.\n- Service area: ${C.cityServed} (confirm in config.js).\n- Pricing: published ranges; municipal/crematorium fees at actuals with receipt; no surge pricing.\n`,
};
mkdirSync(join(root, "knowledge"), { recursive: true });
for (const [name, body] of Object.entries(files)) {
  writeFileSync(join(root, "knowledge", name), body);
  console.log("wrote knowledge/" + name);
}
