import "server-only";

import { readFile } from "node:fs/promises";
import path from "node:path";

async function approvedDoc(file: string): Promise<string | null> {
  try {
    const text = await readFile(path.join(process.cwd(), "docs", file), "utf8");
    // Keep unreviewed placeholder text off the public route. Markdown links "[text](url)" are allowed.
    if (/TƏSDİQ|QƏRAR TƏLƏB OLUNUR|\[[^\]]+\](?!\()/iu.test(text)) return null;
    return text;
  } catch {
    return null;
  }
}

export function getApprovedMobilePrivacyPolicy() {
  return approvedDoc("mobile-privacy-policy-web-az.md");
}

export function getApprovedMobileTerms() {
  return approvedDoc("mobile-terms-web-az.md");
}
