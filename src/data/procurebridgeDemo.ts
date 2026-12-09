import type { ETBDemoDetail } from "@/data/work";

const A = "/assets/procurebridge-demo";

/** "View full details" content for ProcureBridge, a local sourcing workbench
 *  for one procurement manager: spend analysis, intake, bid comparison and
 *  supplier scoring, award, purchase orders, supplier risk and contract
 *  renewals. Same extended detail shape as AtomicOS, CaseBrief and Cortex.
 *
 *  Every figure in the screenshots is the fictional sample data that ships
 *  with the app. The stats below describe the build itself, not results. */
export const PROCUREBRIDGE_DEMO: ETBDemoDetail = {
  heroCategory: "Supply Chain Apps",
  story: [
    "Procurement decisions are usually made from scattered pieces. Spend sits in an accounting export, bids arrive as email attachments, supplier performance lives in someone’s memory, and contract notice dates slip past unnoticed. When it is time to choose a supplier, the lowest price on the page often wins because the rest of the picture is too hard to pull together.",
    "ProcureBridge is a sourcing workbench I built for a single procurement manager. It follows the work from start to finish: find where spend needs attention, take in requests, run a bid event, score and compare suppliers, award the business, issue purchase orders, watch how suppliers actually deliver, and decide what to do when a contract comes up for renewal.",
    "Every score, warning and recommendation shows the facts behind it, so a buyer can explain a sourcing decision, not just make one.",
  ],
  principle:
    "A supplier decision should be easy to explain: the price, the trade-offs, and the evidence behind them.",
  stats: [
    {
      value: "15",
      label: "Connected screens",
      detail:
        "Spend, intake, sourcing events, orders, contracts, suppliers and parts in one local app.",
      icon: "checklist",
    },
    {
      value: "4",
      label: "Award scenarios",
      detail:
        "Worked out from the bids, then adjustable line by line before anything is confirmed.",
      icon: "trend-up",
    },
    {
      value: "4",
      label: "Supplier-risk KPIs",
      detail:
        "On-time orders, spend with no backup, single-source parts and open problems.",
      icon: "pulse",
    },
    {
      value: "140",
      label: "Automated checks",
      detail:
        "Award, intake and supplier rules plus an API smoke test, all passing.",
      icon: "spark",
    },
  ],
  // Captured from a fresh sandbox install with the app's fictional sample
  // data, never the owner's own database. Ordered to follow the work:
  //   where to look -> request -> compare -> award -> supplier risk -> renewal.
  screenshots: [
    {
      src: `${A}/procurebridge-dashboard.webp`,
      alt: "ProcureBridge dashboard with spend under strategy, savings awarded, savings in the pipeline, live events, and a list of items that need attention such as a late order and a passed contract notice date.",
      caption:
        "One view of what needs attention today: late orders, stock-outs, contract notice dates and suppliers slipping on delivery.",
      width: 1920,
      height: 1200,
    },
    {
      src: `${A}/procurebridge-spend-analysis.webp`,
      alt: "Spend analysis showing total spend, top-five supplier share, tail spend and unmatched spend, above a ranked list of categories flagged for no live strategy, never bid out, fragmented, or mostly off contract.",
      caption:
        "Imported spend becomes a ranked list of where to look first, with the reason for every flag.",
      width: 1920,
      height: 1200,
    },
    {
      src: `${A}/procurebridge-intake-agent.webp`,
      alt: "Intake page listing purchase requests with the sourcing agent's call for each one: Human-led, Needs approval, or Automated, with the rule that decided it.",
      caption:
        "A rule-based sourcing agent turns requests into draft events and says who acts next, and why.",
      width: 1920,
      height: 1200,
    },
    {
      src: `${A}/procurebridge-bid-comparison.webp`,
      alt: "Bid comparison matrix for a corrugated carton RFQ ranking four suppliers by weighted score, with total cost, gap to the lowest bid, savings against baseline, lead time and payment terms, and a panel for testing the weights.",
      caption:
        "Suppliers ranked on a common weighted model, with a weight tester that shows whether the ranking holds.",
      width: 1920,
      height: 1200,
    },
    {
      src: `${A}/procurebridge-award-scenarios.webp`,
      alt: "Award tab comparing ready-made scenarios, such as the top-ranked supplier and the lowest single bid, above a line-by-supplier table where each line can be given to one supplier or split.",
      caption:
        "Compare ways to award before committing, then give or split each line between suppliers.",
      width: 1920,
      height: 1200,
    },
    {
      src: `${A}/procurebridge-supplier-risk.webp`,
      alt: "Suppliers page tracking four supplier-risk KPIs against a starting point, above a table of categories that have fewer than two approved suppliers.",
      caption:
        "Supplier risk measured from records: on-time delivery, spend with no backup supplier, single-source parts and open problems.",
      width: 1920,
      height: 1200,
    },
    {
      src: `${A}/procurebridge-supplier-report-card.webp`,
      alt: "Supplier report card marked Act now, showing on-time delivery for the last 12 months, spend, open problems, plain-language warning signs, a delivery history and a log of quality and delivery problems.",
      caption:
        "Each supplier gets a report card built from deliveries and logged problems, not a rating typed from memory.",
      width: 1920,
      height: 1200,
    },
    {
      src: `${A}/procurebridge-renewal-briefing.webp`,
      alt: "Contract renewal briefing recommending renegotiation, listing the reasons: the supplier is rated high risk, there is no purchase history, no recent sourcing event, and the notice date has passed.",
      caption:
        "Before a contract renews, a briefing recommends renew, renegotiate or do not renew, and lists the reasons.",
      width: 1920,
      height: 1200,
    },
  ],
  howItWorks: [
    {
      title: "Find where to look first",
      body: "Import invoice or payment lines from an accounting export. ProcureBridge groups spend by category and supplier, then flags categories with no live strategy, nothing bid out in 24 months, spend spread across many suppliers, or most spend off contract. The list is ranked by spend times the number of flags. It never invents a savings figure.",
    },
    {
      title: "Turn requests into sourcing events",
      body: "Requests come in one item per line, such as “200 x nitrile gloves.” A rule-based sourcing agent drafts the event and sorts it into one of three tiers: Automated, Needs approval, or Human-led. Strategic and bottleneck categories and large requests stay with the buyer, and a category with too few approved suppliers waits for approval.",
    },
    {
      title: "Collect bids in one format",
      body: "Each supplier gets a bid sheet that opens in Excel. Prices, freight, lead time and payment terms come back in the same structure, or can be entered by hand, so every bid can be compared line for line.",
    },
    {
      title: "Score every supplier the same way",
      body: "Price and lead time score themselves against the best bid. Quality, service and other criteria are scored by the buyer from 0 to 10. A weighted score ranks the field, and a weight tester shows whether the ranking survives a change in priorities. If the leader is not the cheapest, the screen says so.",
    },
    {
      title: "Award with the trade-offs in view",
      body: "Four ready-made scenarios come straight from the bids: the top-ranked supplier, the lowest single bid, the cheapest pair of suppliers, and the lowest price on every line. Pick one, adjust it line by line, and the savings and rationale are recorded. Purchase orders are issued to each winning supplier.",
    },
    {
      title: "Keep watching after the award",
      body: "Receipts against purchase orders build each supplier’s on-time record. Logged problems, sole-source exposure and spend share add warning signs, and each supplier is marked Act now, Watch, or No warning signs. When a contract nears its notice date, a renewal briefing recommends what to do and why.",
    },
  ],
  differentiators: [
    {
      title: "Price is one criterion, not the decision",
      body: "Suppliers are ranked on a weighted model that includes lead time, quality and the buyer’s own scores. When the best-value supplier is not the lowest bid, ProcureBridge says so and asks whether the extra cost buys real value.",
    },
    {
      title: "Supplier risk from evidence",
      body: "On-time delivery comes from purchase orders and receipts. Single-source categories and parts, logged quality problems and spend concentration are counted from the records. Ratings typed from memory are one signal among many, not the whole picture.",
    },
    {
      title: "Every flag explains itself",
      body: "Warnings are written as plain sentences with the figures that triggered them, such as “50% of orders on time in the last 12 months (2 of 4). The target is 95%.” A buyer can act on them without digging through the data.",
    },
    {
      title: "Scenarios before commitment",
      body: "Award options are compared side by side before anything is confirmed, and a line can be split between suppliers to build in a backup source. An award cannot be reopened while its purchase orders are live.",
    },
    {
      title: "Automation with visible limits",
      body: "The sourcing agent follows rules set on one page: value limits, minimum approved suppliers, invite counts, bid windows, and the categories that always stay with the buyer. A dry run shows what it would do, every call it makes is logged, and it only ever creates draft events.",
    },
    {
      title: "Built for one person, on one computer",
      body: "No login, no setup project, no data leaving the machine. Everything sits in one local database file that can be backed up by copying it.",
    },
  ],
  differentiatorsNote:
    "ProcureBridge gathers the evidence and does the arithmetic. The sourcing decision stays with the buyer.",
  techSections: [
    {
      title: "Shared decision rules",
      body: "Scoring, award scenarios, supplier warning signs, spend flags and renewal advice are written once as pure TypeScript functions in a shared layer. The server, the screens and the tests all call the same code, so the number on screen is the number that was tested.",
    },
    {
      title: "Local-first stack",
      body: "A React and Vite front end talks to an Express API backed by SQLite compiled to WebAssembly, so nothing native has to build. The server listens only on 127.0.0.1, and all data lives in a single database file.",
    },
    {
      title: "Award engine",
      body: "Awards are stored as quantities per line per supplier. Freight is shared out by the value awarded, savings are measured against the event baseline, and a blended score weights each winner by the value it receives. The two-supplier scenario tries every pair and gives each line to whichever of the two priced it lower.",
    },
    {
      title: "Rule-based sourcing agent",
      body: "The agent reads line items from the request text, places the category on the Kraljic matrix, and checks the estimated value, the number of approved suppliers and the lead time against the guardrails. It returns a tier and its reasons. It calls no AI model and no outside service.",
    },
    {
      title: "Supplier risk model",
      body: "An order counts as on time only when every line arrives in full by the expected date. Fewer than three orders in 12 months are not judged. Under 95% is a watch item and under 85% means act now. Sole-source categories and parts, open problems and a spend share of 20% or more add warning signs.",
    },
    {
      title: "Data in, data out",
      body: "Spend, categories, suppliers and parts import from CSV, and re-importing the same export skips rows already on file. Comparisons and parts lists export to CSV. The in-app guide and the downloadable manuals are generated from the same help text.",
    },
    {
      title: "Tested end to end",
      body: "140 automated checks cover the award, intake and supplier rules, plus an API smoke test that runs against a throwaway database.",
    },
  ],
  // Short plain-text fallback (required by the type). techSections above is
  // what renders.
  techBreakdown: [
    "Shared decision rules: scoring, awards, risk flags and renewal advice as pure functions used by server, UI and tests.",
    "Local-first stack: React, Vite, Express and SQLite (WebAssembly), listening on 127.0.0.1 only.",
    "Rule-based sourcing agent with guardrails, a dry run and a log of every call.",
    "140 automated checks across award, intake and supplier logic plus an API smoke test.",
  ],
  outcomes: [
    "Built a working sourcing workbench that runs end to end on one computer, from spend analysis and intake through bid comparison, award, purchase orders, receiving and contract renewal.",
    "Turned supplier evaluation into a repeatable model: weighted scoring, a weight tester, four award scenarios and line-level awards, with the rationale and savings recorded.",
    "Replaced hand-typed supplier ratings with report cards built from delivery records, logged problems and single-source exposure, plus four supplier-risk KPIs tracked against a starting point.",
    "Covered the core rules with 140 automated checks, all passing.",
  ],
  lessonsLearned: [
    "Narrow beats complete. An early version copied a full request-to-pay suite, including approval routing and invoice matching. For one person with no login, approvals became a log you fill in yourself and invoice matching meant re-keying data that already lives in accounting. Cutting them made the tool sharper.",
    "Supplier risk needs evidence. Ratings and risk levels typed by hand were the weakest part of the first build. Risk only became useful once it was built from orders, receipts and logged problems.",
    "A number needs its reason. Writing each warning as a sentence with its figures, instead of a bare score, makes it clear what to do next.",
    "Automation needs limits a buyer can read. Keeping the agent to draft events, with its rules and a dry run on one page, makes it clear what it will and will not do.",
  ],
  limitations: [
    "No public demo. ProcureBridge runs on one computer, listens only on 127.0.0.1 and has no login. The screenshots use the fictional sample data that ships with the app.",
    "Single user. There are no roles, approval routing or team workspaces.",
    "No live connections. Spend, suppliers and parts come in by CSV, and it does not connect to an ERP, accounting system or supplier portal.",
    "Bid sheets are CSV files that open in Excel, not .xlsx workbooks.",
    "Realised savings are measured at the order price. With no invoice data, finance would still need to check them against what was paid.",
    "The sourcing agent is rule-based. It needs a category and clear line items, and it will not interpret a vague request the way a person would.",
  ],
};
