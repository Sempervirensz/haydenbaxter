"use client";

/* The unlocked client demo: one sample purchase through three steps, each with
   one measure. Everything is scripted from the decrypted content, so it plays
   the same way for every visitor and makes no network calls.

   Only layout and generic button labels live here. Scenario text, names and
   figures come from `content` (see ./types.ts). */

import { useState, type ReactNode } from "react";
import { ArrowRight, Check, Lock, RotateCcw } from "lucide-react";
import type { CompareCell, DemoContent, DemoKpi } from "./types";

type StepState = "locked" | "open" | "done";

function Kpi({ kpi, note, reached }: { kpi: DemoKpi; note: string; reached: boolean }) {
  return (
    <aside className={`cd-kpi${reached ? " is-reached" : ""}`} aria-label={`Measure: ${kpi.name}`}>
      <p className="cd-eyebrow">The measure</p>
      <p className="cd-kpi__name">{kpi.name}</p>
      <p className="cd-kpi__measure">{kpi.measure}</p>
      <div className="cd-kpi__values">
        <div className="cd-kpi__value">
          <span className="cd-kpi__num">{kpi.before}</span>
          <span className="cd-kpi__label">{kpi.beforeLabel}</span>
        </div>
        <ArrowRight aria-hidden="true" className="cd-kpi__arrow" />
        <div className="cd-kpi__value cd-kpi__value--after">
          <span className="cd-kpi__num">{kpi.after}</span>
          <span className="cd-kpi__label">{kpi.afterLabel}</span>
        </div>
      </div>
      <p className="cd-kpi__note">{note}</p>
    </aside>
  );
}

function Step(props: {
  index: number;
  id: string;
  name: string;
  lead: string;
  kpi: DemoKpi;
  kpiNote: string;
  state: StepState;
  children: ReactNode;
}) {
  const { index, id, name, lead, kpi, kpiNote, state, children } = props;
  return (
    <section id={`step-${id}`} className={`cd-step is-${state}`} aria-labelledby={`step-${id}-title`}>
      <header className="cd-step__head">
        <span className="cd-step__num">Step {index} of 3</span>
        <h2 id={`step-${id}-title`} className="cd-step__title">
          {name}
        </h2>
        {state === "done" && (
          <span className="cd-tag cd-tag--ok">
            <Check aria-hidden="true" size={14} /> Done
          </span>
        )}
      </header>
      <div className="cd-step__intro">
        <p className="cd-step__lead">{lead}</p>
        <Kpi kpi={kpi} note={kpiNote} reached={state === "done"} />
      </div>
      {state === "locked" ? (
        <p className="cd-step__locked">
          <Lock aria-hidden="true" size={16} /> Finish step {index - 1} to open this step.
        </p>
      ) : (
        <div className="cd-step__body">{children}</div>
      )}
    </section>
  );
}

function Done({ text, nextHref, nextLabel }: { text: string; nextHref?: string; nextLabel?: string }) {
  return (
    <div className="cd-done" role="status">
      <Check aria-hidden="true" size={18} className="cd-done__icon" />
      <p>{text}</p>
      {nextHref && (
        <a className="cd-btn cd-btn--primary" href={nextHref}>
          {nextLabel} <ArrowRight aria-hidden="true" size={16} />
        </a>
      )}
    </div>
  );
}

function FlagTag({ cell }: { cell: CompareCell }) {
  if (!cell.flag) return null;
  return (
    <span className={`cd-tag cd-tag--${cell.flag}`}>{cell.flag === "gap" ? "Gap" : "Does not match"}</span>
  );
}

export default function ClientDemo({ content }: { content: DemoContent }) {
  const { meta, hero, purchase, steps, clarify, compare, followUp, close, kpiNote } = content;
  const questions = followUp.questions;

  // 0 request only · 1 gaps found · 2 answers in · 3 approved
  const [s1, setS1] = useState(0);
  // 0 raw quotes · 1 table built · 2 value corrected · 3 all confirmed
  const [s2, setS2] = useState(0);
  const [drafts, setDrafts] = useState<string[]>(() => questions.map((q) => q.draft));
  const [approved, setApproved] = useState<boolean[]>(() => questions.map(() => false));
  const [replies, setReplies] = useState(false);

  const allApproved = approved.every(Boolean);
  const state1: StepState = s1 === 3 ? "done" : "open";
  const state2: StepState = s1 < 3 ? "locked" : s2 === 3 ? "done" : "open";
  const state3: StepState = s2 < 3 || s1 < 3 ? "locked" : replies ? "done" : "open";
  const stepStates = [state1, state2, state3];

  const missing = clarify.fields.filter((f) => f.found === null);
  const foundCount = clarify.fields.length - missing.length;

  const cells = compare.rows.flatMap((r) => r.cells);
  const flaggedCount = cells.filter((c) => c.flag).length;
  const checkCell = cells.find((c) => c.check);
  const checkCount = cells.filter((c) => c.check).length;
  const confirmedCount = cells.length - checkCount;
  const accuracy = Math.round((confirmedCount / cells.length) * 100);

  const answeredCount = questions.filter((q) => q.reply).length;
  const resolution = Math.round((answeredCount / questions.length) * 100);

  function showAll() {
    setS1(3);
    setS2(3);
    setApproved(questions.map(() => true));
    setReplies(true);
  }

  function startOver() {
    setS1(0);
    setS2(0);
    setDrafts(questions.map((q) => q.draft));
    setApproved(questions.map(() => false));
    setReplies(false);
  }

  const started = s1 > 0;

  return (
    <div className="cd-root">
      <header className="cd-top">
        <div className="cd-wrap cd-top__row">
          <span className="cd-wordmark">ProcureBridge</span>
          <span className="cd-top__for">{meta.preparedFor}</span>
        </div>
      </header>

      <main id="main">
        <section className="cd-hero">
          <div className="cd-wrap">
            <p className="cd-hero__eyebrow">{meta.preparedFor}</p>
            <h1 className="cd-hero__title">{hero.headline}</h1>
            <p className="cd-hero__sub">{hero.sub}</p>
            <ul className="cd-hero__points">
              {hero.points.map((point) => (
                <li key={point}>
                  <Check aria-hidden="true" size={16} /> {point}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="cd-wrap cd-stack">
          <section className="cd-card cd-purchase" aria-labelledby="cd-purchase-title">
            <div>
              <p className="cd-eyebrow">{purchase.label}</p>
              <h2 id="cd-purchase-title" className="cd-purchase__title">
                {purchase.title}
              </h2>
              <p className="cd-purchase__summary">{purchase.summary}</p>
            </div>
            <dl className="cd-facts">
              {purchase.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <nav className="cd-steps" aria-label="Steps in this demo">
            <ol>
              {steps.map((step, i) => (
                <li key={step.id}>
                  <a href={`#step-${step.id}`} className={`cd-steps__link is-${stepStates[i]}`}>
                    <span className="cd-steps__num" aria-hidden="true">
                      {stepStates[i] === "done" ? <Check size={14} /> : i + 1}
                    </span>
                    <span>
                      {step.short}
                      <span className="cd-sr">
                        {stepStates[i] === "done"
                          ? " (done)"
                          : stepStates[i] === "locked"
                            ? " (not open yet)"
                            : " (current)"}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
            <div className="cd-steps__tools">
              {state3 !== "done" && (
                <button type="button" className="cd-btn cd-btn--quiet" onClick={showAll}>
                  Short on time? Show all steps finished
                </button>
              )}
              {started && (
                <button type="button" className="cd-btn cd-btn--quiet" onClick={startOver}>
                  <RotateCcw aria-hidden="true" size={14} /> Start over
                </button>
              )}
            </div>
          </nav>

          {/* ── Step 1 ─────────────────────────────────────────────────── */}
          <Step
            index={1}
            id={steps[0].id}
            name={steps[0].name}
            lead={clarify.lead}
            kpi={clarify.kpi}
            kpiNote={kpiNote}
            state={state1}
          >
            <div className="cd-email">
              <p className="cd-email__meta">
                <strong>From:</strong> {clarify.request.from}
              </p>
              <p className="cd-email__meta">
                <strong>Subject:</strong> {clarify.request.subject}
              </p>
              <p className="cd-email__body">{clarify.request.body}</p>
            </div>

            {s1 === 0 && (
              <div className="cd-actions">
                <button type="button" className="cd-btn cd-btn--primary" onClick={() => setS1(1)}>
                  Check the request
                </button>
                <span className="cd-actions__hint">See what a supplier would still need to know.</span>
              </div>
            )}

            {s1 >= 1 && (
              <>
                <p className="cd-count" role="status">
                  {s1 === 1
                    ? `${foundCount} of ${clarify.fields.length} required fields found. ${missing.length} questions drafted in one message.`
                    : `${clarify.fields.length} of ${clarify.fields.length} required fields confirmed.`}
                </p>
                <ul className="cd-fields">
                  {clarify.fields.map((field) => {
                    const wasMissing = field.found === null;
                    const filled = !wasMissing || s1 >= 2;
                    return (
                      <li key={field.label} className={`cd-field${filled ? " is-filled" : " is-missing"}`}>
                        <div className="cd-field__head">
                          <span className="cd-field__label">{field.label}</span>
                          {!wasMissing ? (
                            <span className="cd-tag cd-tag--ok">In the request</span>
                          ) : s1 === 1 ? (
                            <span className="cd-tag cd-tag--gap">Missing</span>
                          ) : (
                            <span className="cd-tag cd-tag--ok">Answered</span>
                          )}
                        </div>
                        {!wasMissing && <p className="cd-field__value">{field.found}</p>}
                        {wasMissing && (
                          <>
                            {field.hint && s1 === 1 && <p className="cd-field__hint">{field.hint}</p>}
                            <p className="cd-field__q">
                              <span className="cd-field__who">Drafted question</span>
                              {field.question}
                            </p>
                            {s1 >= 2 && (
                              <>
                                <p className="cd-field__a">
                                  <span className="cd-field__who">Requester</span>
                                  {field.answer}
                                </p>
                                <p className="cd-field__value">{field.value}</p>
                              </>
                            )}
                          </>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </>
            )}

            {s1 === 1 && (
              <div className="cd-actions">
                <button type="button" className="cd-btn cd-btn--primary" onClick={() => setS1(2)}>
                  Show the requester&rsquo;s answers
                </button>
                <span className="cd-actions__hint">One message out, one reply back.</span>
              </div>
            )}
            {s1 === 2 && (
              <div className="cd-actions">
                <button type="button" className="cd-btn cd-btn--primary" onClick={() => setS1(3)}>
                  Approve the requirements
                </button>
                <span className="cd-actions__hint">The buyer signs off before anything goes to suppliers.</span>
              </div>
            )}
            {s1 === 3 && (
              <Done text={clarify.doneNote} nextHref={`#step-${steps[1].id}`} nextLabel="Go to step 2" />
            )}
          </Step>

          {/* ── Step 2 ─────────────────────────────────────────────────── */}
          <Step
            index={2}
            id={steps[1].id}
            name={steps[1].name}
            lead={compare.lead}
            kpi={compare.kpi}
            kpiNote={kpiNote}
            state={state2}
          >
            <div className="cd-quotes">
              {compare.suppliers.map((supplier) => (
                <article key={supplier.id} className="cd-quote">
                  <h3 className="cd-quote__name">{supplier.name}</h3>
                  <p className="cd-quote__format">{supplier.format}</p>
                  <p className="cd-quote__text">{supplier.excerpt}</p>
                </article>
              ))}
            </div>

            {s2 === 0 && (
              <div className="cd-actions">
                <button type="button" className="cd-btn cd-btn--primary" onClick={() => setS2(1)}>
                  Build the comparison
                </button>
                <span className="cd-actions__hint">Three formats into one table.</span>
              </div>
            )}

            {s2 >= 1 && (
              <>
                <p className="cd-count" role="status">
                  {cells.length} values extracted. {flaggedCount} differences flagged.
                </p>
                <p className="cd-swipe">Swipe sideways to see all three suppliers.</p>
                <div className="cd-tablewrap" role="region" aria-label="Quote comparison table" tabIndex={0}>
                  <table className="cd-table">
                    <thead>
                      <tr>
                        <th scope="col">Term</th>
                        {compare.suppliers.map((supplier) => (
                          <th key={supplier.id} scope="col">
                            {supplier.name}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {compare.rows.map((row) => (
                        <tr key={row.label}>
                          <th scope="row">{row.label}</th>
                          {row.cells.map((cell, i) => {
                            const corrected = cell.check && s2 >= 2;
                            const cls = cell.flag
                              ? ` is-${cell.flag}`
                              : cell.check
                                ? corrected
                                  ? " is-corrected"
                                  : " is-check"
                                : "";
                            return (
                              <td key={compare.suppliers[i].id} className={`cd-cell${cls}`}>
                                {cell.check && corrected ? (
                                  <>
                                    <span className="cd-cell__value">{cell.check.corrected}</span>{" "}
                                    <s className="cd-cell__old">{cell.v}</s>
                                    <span className="cd-tag cd-tag--fixed">Corrected by buyer</span>
                                  </>
                                ) : (
                                  <>
                                    <span className="cd-cell__value">{cell.v}</span>
                                    {cell.check && <span className="cd-tag cd-tag--check">Check this</span>}
                                    <FlagTag cell={cell} />
                                    {cell.note && <span className="cd-cell__note">{cell.note}</span>}
                                  </>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr>
                        <th scope="row">
                          {compare.costRow.label}
                          <span className="cd-cell__note">{compare.costRow.note}</span>
                        </th>
                        {compare.costRow.cells.map((value, i) => (
                          <td key={compare.suppliers[i].id} className="cd-cell">
                            <span className="cd-cell__value">{value}</span>
                          </td>
                        ))}
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </>
            )}

            {s2 === 1 && checkCell?.check && (
              <div className="cd-review">
                <p className="cd-review__title">One value needs the buyer&rsquo;s check</p>
                <p className="cd-review__why">{checkCell.check.why}</p>
                <blockquote className="cd-review__source">{checkCell.check.source}</blockquote>
                <div className="cd-actions">
                  <button type="button" className="cd-btn cd-btn--primary" onClick={() => setS2(2)}>
                    Correct it to {checkCell.check.corrected}
                  </button>
                  <span className="cd-actions__hint">The tool shows the supplier&rsquo;s own words next to its reading.</span>
                </div>
              </div>
            )}
            {s2 === 2 && (
              <div className="cd-actions">
                <button type="button" className="cd-btn cd-btn--primary" onClick={() => setS2(3)}>
                  Confirm the other {confirmedCount} values
                </button>
                <span className="cd-actions__hint">Each correction is logged, so accuracy can be tracked.</span>
              </div>
            )}
            {s2 === 3 && (
              <>
                <p className="cd-result" role="status">
                  <strong>
                    {confirmedCount} of {cells.length}
                  </strong>{" "}
                  values confirmed without correction: <strong>{accuracy}%</strong>
                </p>
                <Done text={compare.doneNote} nextHref={`#step-${steps[2].id}`} nextLabel="Go to step 3" />
              </>
            )}
          </Step>

          {/* ── Step 3 ─────────────────────────────────────────────────── */}
          <Step
            index={3}
            id={steps[2].id}
            name={steps[2].name}
            lead={followUp.lead}
            kpi={followUp.kpi}
            kpiNote={kpiNote}
            state={state3}
          >
            <p className="cd-sendnote">{followUp.sendNote}</p>
            <ol className="cd-questions">
              {questions.map((question, i) => (
                <li key={`${question.supplier}-${question.topic}`} className="cd-question">
                  <div className="cd-question__head">
                    <span className="cd-question__to">To {question.supplier}</span>
                    <span className="cd-tag cd-tag--plain">{question.topic}</span>
                    {approved[i] && (
                      <span className="cd-tag cd-tag--ok">
                        <Check aria-hidden="true" size={14} /> Approved
                      </span>
                    )}
                  </div>
                  <label className="cd-sr" htmlFor={`cd-draft-${i}`}>
                    Drafted question to {question.supplier} about {question.topic.toLowerCase()}
                  </label>
                  <textarea
                    id={`cd-draft-${i}`}
                    className="cd-draft"
                    rows={3}
                    value={drafts[i]}
                    readOnly={approved[i]}
                    onChange={(e) => setDrafts((prev) => prev.map((d, j) => (j === i ? e.target.value : d)))}
                  />
                  {!approved[i] && (
                    <div className="cd-actions">
                      <button
                        type="button"
                        className="cd-btn cd-btn--secondary"
                        disabled={!drafts[i].trim()}
                        onClick={() => setApproved((prev) => prev.map((a, j) => (j === i ? true : a)))}
                      >
                        Approve
                      </button>
                      <span className="cd-actions__hint">You can edit the wording first.</span>
                    </div>
                  )}
                  {replies && (
                    <p className={`cd-reply${question.reply ? "" : " is-open"}`}>
                      <span className="cd-field__who">{question.reply ? "Supplier reply" : "Still open"}</span>
                      {question.reply ?? followUp.noReply}
                    </p>
                  )}
                </li>
              ))}
            </ol>

            {!allApproved && (
              <div className="cd-actions">
                <button
                  type="button"
                  className="cd-btn cd-btn--primary"
                  onClick={() => setApproved(questions.map(() => true))}
                >
                  Approve all {questions.length}
                </button>
              </div>
            )}
            {allApproved && !replies && (
              <div className="cd-actions">
                <button type="button" className="cd-btn cd-btn--primary" onClick={() => setReplies(true)}>
                  Show the supplier replies
                </button>
                <span className="cd-actions__hint">Jump ahead to the decision date.</span>
              </div>
            )}

            {replies && (
              <>
                <p className="cd-result" role="status">
                  <strong>
                    {answeredCount} of {questions.length}
                  </strong>{" "}
                  questions answered before the decision: <strong>{resolution}%</strong>
                </p>
                <div className="cd-decision">
                  <h3 className="cd-decision__title">{followUp.decision.title}</h3>
                  <p className="cd-decision__base">{followUp.decision.baseline}</p>
                  <div className="cd-tablewrap" role="region" aria-label={followUp.decision.title} tabIndex={0}>
                    <table className="cd-table cd-table--decision">
                      <thead>
                        <tr>
                          {followUp.decision.columns.map((column) => (
                            <th key={column} scope="col">
                              {column}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {followUp.decision.rows.map((row) => (
                          <tr key={row[0]}>
                            {row.map((value, i) =>
                              i === 0 ? (
                                <th key={i} scope="row">
                                  {value}
                                </th>
                              ) : (
                                <td key={i} className="cd-cell">
                                  {value}
                                </td>
                              )
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="cd-decision__note">{followUp.decision.note}</p>
                </div>
                <Done text={followUp.doneNote} />
              </>
            )}
          </Step>

          <section className="cd-card cd-close" aria-labelledby="cd-close-title">
            <h2 id="cd-close-title" className="cd-close__title">
              {close.title}
            </h2>
            <p>{close.body}</p>
            <ul className="cd-close__kpis">
              {[clarify.kpi, compare.kpi, followUp.kpi].map((kpi, i) => (
                <li key={kpi.name}>
                  <span className="cd-close__step">{steps[i].name}</span>
                  <span className="cd-close__kpi">{kpi.name}</span>
                  <span className="cd-close__measure">{kpi.measure}</span>
                </li>
              ))}
            </ul>
            <p className="cd-close__about">{close.about}</p>
            <p className="cd-close__links">
              {close.links.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </p>
            <p className="cd-close__sign">{close.signoff}</p>
          </section>
        </div>
      </main>

      <footer className="cd-foot">
        <div className="cd-wrap">
          <p>{meta.disclaimer}</p>
          <p>{meta.sampleNote}</p>
        </div>
      </footer>
    </div>
  );
}
