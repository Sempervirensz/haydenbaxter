/* ===========================================================================
   PRIVATE CLIENT DEMO: unlisted, not password-protected.

   Not linked from the nav, footer, sitemap, homepage or any other page, and
   deliberately left out of NON_PUBLIC_PREFIXES in src/data/site.ts: that list
   is published in robots.txt, which would advertise this address. The noindex
   below keeps search engines out instead. Anyone who has the link can open it,
   so it holds only fictional sample data.

   Copy and figures: src/data/clientDemoContent.json.
   To remove the page: delete this folder, src/components/client-demo/ and
   src/data/clientDemoContent.json.
   =========================================================================== */

import type { Metadata } from "next";
import ClientDemo from "@/components/client-demo/ClientDemo";
import content from "@/data/clientDemoContent.json";
import type { DemoContent } from "@/components/client-demo/types";
import "@/components/client-demo/client-demo.css";

export const metadata: Metadata = {
  title: { absolute: content.meta.pageTitle },
  description: "A short sample of ProcureBridge.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  openGraph: null,
  twitter: null,
};

export default function PrivateClientDemoPage() {
  return <ClientDemo content={content as DemoContent} />;
}
