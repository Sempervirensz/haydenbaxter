import type { ETBProject } from "@/data/work";

/* ProcureBridge-only hero treatment.
 *
 * Nothing here is shared with Cortex, AtomicOS or CaseBrief. The governing
 * fact about this mark: it is navy and red thread on a pure white ground —
 * sampled at #ffffff in all four corners. Crushing that white to page black
 * (the AtomicOS technique) would take the navy thread with it, and a dark
 * plinth (CaseBrief) would leave a white square floating on it. So the mark
 * keeps its own ground: a white tile, cut like a sewn patch, sitting beside
 * the title on the dark page. One variant, so there is no lab yet. */

interface Props {
  project: ETBProject;
}

export default function ProcureBridgeMarkHero({ project }: Props) {
  const category = project.demo?.heroCategory ?? project.category;
  const mark = project.mark;

  return (
    <header className="etb-page__hero pb-hero pb-hero--patch">
      <div className="pb-patch">
        {mark ? (
          <span className="pb-patch__tile">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="pb-patch__img"
              src={mark.src}
              alt={mark.alt}
              width={mark.width}
              height={mark.height}
            />
          </span>
        ) : null}
        <div className="pb-patch__text">
          <span className="etb-page__category">{category}</span>
          <h1 className="etb-page__title">{project.name}</h1>
        </div>
      </div>
      <p className="etb-page__oneLiner">{project.oneLiner}</p>
      <div className="etb-page__tags">
        {project.tags.map((tag) => (
          <span key={tag} className="etb-page__tag">
            {tag}
          </span>
        ))}
      </div>
    </header>
  );
}
