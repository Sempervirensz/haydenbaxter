// Registry for the local-only Labs hub (/admin/labs). Add new experiments here
// and they show up in the hub. Keep paths in sync with src/app routes.

export interface LabLink {
  label: string;
  path: string;
  note?: string;
}

export interface LabGroup {
  title: string;
  items: LabLink[];
}

export const LAB_GROUPS: LabGroup[] = [
  {
    title: "Production pages",
    items: [
      { label: "Home", path: "/" },
      { label: "Journal", path: "/blog" },
      { label: "Selected AI Work", path: "/emerging-tech-builds" },
      { label: "↳ AtomicOS", path: "/emerging-tech-builds/atomic-os" },
      { label: "↳ CaseBrief", path: "/emerging-tech-builds/casebrief" },
      { label: "↳ Cortex", path: "/emerging-tech-builds/cortex" },
      { label: "↳ ProcureBridge", path: "/emerging-tech-builds/procurebridge" },
      { label: "Composer (admin)", path: "/admin/compose" },
    ],
  },
  {
    title: "Design Lab",
    items: [
      { label: "Design Lab", path: "/design-lab", note: "Four-Card Threshold + experiments" },
      { label: "Soft-Lock Entry (homepage mirror)", path: "/design-lab/soft-lock" },
      { label: "Entry route chooser", path: "/entry-cta-lab", note: "Story Mode vs. Business Mode beneath the deck · 5 layout directions" },
      { label: "↳ Display sizes", path: "/entry-cta-lab/viewer", note: "The five directions framed from 375 to 4K" },
      { label: "Hero type lab", path: "/hero-type-lab", note: "5 size + measure iterations · live line-count readout" },
      { label: "Personas lab", path: "/personas-lab", note: "4 glass directions · hover, focus and tap expand" },
      {
        label: "Identity lab",
        path: "/identity-lab",
        note: "About + Personas \u00b7 5 identity concepts against the shipped sections \u00b7 site-map + SEO readout per concept",
      },
    ],
  },
  {
    title: "Work — cinematic",
    items: [
      { label: "WorldPulse hero lab", path: "/worldpulse-hero-lab", note: "Headline + hover-panel A/B/C" },
      { label: "↳ WorldPulse mobile concepts", path: "/worldpulse-hero-lab/mobile", note: "Three phone directions for card 01" },
      { label: "Work — mobile variations", path: "/site-parallax-lab/work-mobile-variants", note: "Fidelity-first · 3 per card · desktop-anchored" },
      { label: "Work — mobile system (all four)", path: "/site-parallax-lab/work-mobile", note: "Batch 5 — superseded by the variations lab" },
      { label: "Cinematic Work Stack", path: "/site-parallax-lab/work-cinema" },
      { label: "↳ Responsive Viewer", path: "/site-parallax-lab/work-cinema/viewer" },
      { label: "Work merged (CD scroll + cinematic)", path: "/site-parallax-lab/work-merged" },
      { label: "Sticky Depth Handoff", path: "/site-parallax-lab/work-handoff" },
      { label: "Work display lab", path: "/work-display-lab" },
      { label: "Work preview", path: "/work-preview" },
    ],
  },
  {
    title: "Scroll & parallax",
    items: [
      { label: "Site parallax lab", path: "/site-parallax-lab" },
      { label: "Site parallax — live sections", path: "/site-parallax-lab/live" },
      { label: "Scroll lab", path: "/lab/scroll" },
      { label: "Scroll systems", path: "/lab/scroll-systems" },
      { label: "Responsive lab", path: "/responsive-lab" },
    ],
  },
  {
    title: "Cards & CD player",
    items: [
      { label: "CD lab", path: "/cd-lab" },
      { label: "CD lab (desktop)", path: "/cd-lab-desktop" },
      { label: "Card lighting", path: "/lab/card-lighting" },
      { label: "Card motion", path: "/lab/card-motion" },
      { label: "Card sizing", path: "/lab/card-sizing" },
      { label: "Button effects", path: "/lab/button-effects" },
    ],
  },
  {
    title: "Consulting",
    items: [
      {
        label: "CTA row lab",
        path: "/cta-lab",
        note: "Choices always visible, wired to the screens · 5 iterations (incl. ETB bars) × blue/gold",
      },
      {
        label: "Consulting paths lab",
        path: "/consulting-paths-lab",
        note: "Two paths inside Start a Consulting Project — Fractional AI Partner / Supply Chain Advisor, expanding upward",
      },
      {
        label: "Consulting colour lab",
        path: "/consulting-color-lab",
        note: "Visual hierarchy + readability for the Consulting screen \u00b7 control + Drafting / Letterpress / Index over identical copy",
      },
      {
        label: "Offer page lab",
        path: "/offer-lab",
        note: "5 layouts × dark/paper for the three offers — dossier, editorial, index, stack, split",
      },
      {
        label: "↳ CTA row — in site",
        path: "/cta-lab/in-site",
        note: "The row rendered inside the real page, among its neighbours",
      },
      {
        label: "↳ CTA interaction lab (3 concepts)",
        path: "/cta-lab/concepts",
        note: "Rail / Split / Fold — the explorer that shipped Rail to production",
      },
      {
        label: "Experience lab",
        path: "/experience-lab",
        note: "Path 03 only \u00b7 8 directions for \u201cMy Experience\u201d, rendered inside the real Consulting card \u00b7 mobile-first, with a fits/overflows readout",
      },
      { label: "Consulting hero lab", path: "/consulting-hero-lab" },
      { label: "Consulting lab", path: "/consulting-lab" },
      { label: "Consulting parallax lab", path: "/consulting-parallax-lab" },
    ],
  },
  {
    title: "Supply chain & globe",
    items: [
      { label: "Supply chain lab", path: "/sc-lab" },
      { label: "Supply chain lab (alt)", path: "/supply-chain-lab" },
      { label: "Supply chain — mobile", path: "/supply-chain-mobile-lab" },
      { label: "Globe card lab", path: "/globe-card-lab" },
      { label: "Globe sandbox", path: "/globe-sandbox" },
    ],
  },
  {
    title: "Emerging tech",
    items: [
      { label: "ETB lab", path: "/etb-lab" },
      { label: "ETB overlay sandbox", path: "/etb-overlay-sandbox" },
      {
        label: "AtomicOS mark lab",
        path: "/atomicos-mark-lab",
        note: "AtomicOS only \u00b7 4 hero treatments for the embroidered atom \u2014 free float / orbit field / ledger plate / cadence row \u2014 over the real page",
      },
      {
        label: "CaseBrief mark lab",
        path: "/casebrief-mark-lab",
        note: "CaseBrief only \u00b7 4 hero treatments for the cube \u2014 navy plinth / corner monolith / case stack / chip lockup \u2014 over the real page",
      },
      {
        label: "Cortex mark lab",
        path: "/cortex-mark-lab",
        note: "Cortex only \u00b7 7 hero treatments for the embroidered brain \u2014 plate / lockup / field / disc seal / macro / sleeve / persistent badge \u2014 over the real page",
      },
    ],
  },
  {
    title: "Content & narrative",
    items: [
      { label: "Detail lab", path: "/detail-lab" },
      { label: "Description lab", path: "/description-lab" },
      { label: "Narrative lab", path: "/narrative-lab" },
      { label: "Handwriting lab", path: "/handwriting-lab" },
    ],
  },
  {
    title: "Previews",
    items: [
      { label: "AtomicOS preview", path: "/atomicos-preview" },
      { label: "ProcureBridge preview", path: "/procurebridge-preview" },
    ],
  },
];
