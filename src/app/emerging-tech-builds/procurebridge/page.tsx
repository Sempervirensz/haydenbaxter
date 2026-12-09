import { socialCard } from "@/data/site";
import type { Metadata } from "next";
import ProjectDetailPage from "@/components/etb-page/ProjectDetailPage";
import ProcureBridgeMarkHero from "@/components/etb-page/procurebridge/ProcureBridgeMarkHero";
import "@/components/etb-page/procurebridge/procurebridge-mark.css";
import JsonLd from "@/components/JsonLd";
import { findEtbProject } from "@/data/etbProjects";
import { projectPageGraph } from "@/data/schema";
import { notFound } from "next/navigation";

const PROJECT = findEtbProject("procurebridge");
const DESCRIPTION =
  PROJECT?.panel?.description ??
  "A sourcing workbench that scores suppliers on a common model and shows the evidence behind every sourcing decision.";

export const metadata: Metadata = {
  title: "ProcureBridge | Selected AI Work",
  description: DESCRIPTION,
  alternates: { canonical: "/emerging-tech-builds/procurebridge" },
  ...socialCard({ title: "ProcureBridge | Selected AI Work | Hayden Baxter", description: DESCRIPTION, path: "/emerging-tech-builds/procurebridge" }),

};

// The mark leads this page as a white patch — it keeps its own white ground
// rather than being crushed into the page. ProcureBridge only: the treatment
// lives in components/etb-page/procurebridge and reaches this page via the
// `pb-skin` wrapper.
export default function ProcureBridgePage() {
  if (!PROJECT) notFound();
  return (
    <>
      <JsonLd
        data={projectPageGraph({
          path: "/emerging-tech-builds/procurebridge",
          name: PROJECT.name,
          description: DESCRIPTION,
          keywords: PROJECT.tags,
          image: PROJECT.screenshot,
          parentName: "Selected AI Work",
          parentPath: "/emerging-tech-builds",
        })}
      />
      <div className="pb-skin" data-pb-variant="patch">
        <ProjectDetailPage
          project={PROJECT}
          hero={<ProcureBridgeMarkHero project={PROJECT} />}
        />
      </div>
    </>
  );
}
