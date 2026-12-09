/* Shape of the demo content in src/data/clientDemoContent.json. Scenario text,
   names and figures live there; this folder holds only layout. */

export type DemoKpi = {
  name: string;
  measure: string;
  beforeLabel: string;
  before: string;
  afterLabel: string;
  after: string;
};

export type ClarifyField = {
  label: string;
  found: string | null;
  hint?: string;
  question?: string;
  answer?: string;
  value?: string;
};

export type CompareCell = {
  v: string;
  flag?: "gap" | "conflict";
  note?: string;
  check?: { source: string; why: string; corrected: string };
};

export type DemoContent = {
  meta: { pageTitle: string; preparedFor: string; disclaimer: string; sampleNote: string };
  hero: { headline: string; sub: string; points: string[] };
  purchase: {
    label: string;
    title: string;
    summary: string;
    facts: { label: string; value: string }[];
  };
  steps: { id: string; name: string; short: string }[];
  clarify: {
    lead: string;
    kpi: DemoKpi;
    request: { from: string; subject: string; body: string };
    fields: ClarifyField[];
    doneNote: string;
  };
  compare: {
    lead: string;
    kpi: DemoKpi;
    suppliers: { id: string; name: string; format: string; excerpt: string }[];
    rows: { label: string; cells: CompareCell[] }[];
    costRow: { label: string; note: string; cells: string[] };
    doneNote: string;
  };
  followUp: {
    lead: string;
    kpi: DemoKpi;
    sendNote: string;
    questions: { supplier: string; topic: string; draft: string; reply: string | null }[];
    noReply: string;
    decision: {
      title: string;
      baseline: string;
      columns: string[];
      rows: string[][];
      note: string;
    };
    doneNote: string;
  };
  close: {
    title: string;
    body: string;
    about: string;
    links: { label: string; href: string }[];
    signoff: string;
  };
  kpiNote: string;
};
