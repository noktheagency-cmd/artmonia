import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getApprovedMobileTerms } from "@/lib/mobile-privacy-policy";
import { managedMetadata } from "@/lib/managed-metadata";
import styles from "../mexfilik-siyaseti/policy.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const published = Boolean(await getApprovedMobileTerms());
  const metadata = await managedMetadata("Artmonia Mobile | İstifadə şərtləri", "Artmonia Mobile tətbiqinin istifadə şərtləri və icma qaydaları.", "/istifade-sertleri");
  return published ? metadata : { ...metadata, robots: { index: false, follow: false }, alternates: undefined };
}

export default async function MobileTermsPage() {
  const terms = await getApprovedMobileTerms();
  if (!terms) notFound();

  return (
    <main className={styles.page}>
      <article className={styles.article}>
        <Markdown remarkPlugins={[remarkGfm]}>{terms}</Markdown>
      </article>
    </main>
  );
}
