/* ═══════════════════════════════════════════════════════════════════
 * Official manuals as DAK AI knowledge.
 *
 * Full text of the India Post books the MTS syllabus is set from,
 * extracted from the official PDFs and split clause by clause / rule
 * by rule so DAK AI can cite "PO Guide Part I · Clause 170".
 *
 * These are rule books of a named edition. Their rates and fees can be
 * out of date — current tariffs come from official pages and the
 * verified rate book, which outrank these in answers.
 * ═══════════════════════════════════════════════════════════════════ */

import poGuidePart1 from "@/data/manuals/po-guide-part-1.json";
import postalManualVol5 from "@/data/manuals/postal-manual-vol-5.json";
import type { KnowledgeDoc, KnowledgeSection } from "./types";

export function manualDocs(): KnowledgeDoc[] {
  return [
    {
      slug: "manual:po-guide-part-1",
      title: "Post Office Guide Part I (corrected up to 1 July 1985)",
      category: "rules",
      sourceType: "official-manual",
      corpus: "operations",
      url: "https://uat.indiapost.gov.in/VAS/DOP_RTI/PO_Guide_Part-1.pdf",
      authority: "Department of Posts, Government of India",
      sections: (poGuidePart1 as KnowledgeSection[]).map((s) => ({ ...s, heading: `PO Guide Part I · ${s.heading}` })),
    },
    {
      slug: "manual:postal-manual-vol-5",
      title: "Postal Manual Volume V — Post Office and RMS General Regulations (Fifth Edition)",
      category: "operations",
      sourceType: "official-manual",
      corpus: "operations",
      url: "https://upload.indiacode.nic.in/showfile?actid=AC_CEN_37_95_00001_189806_1523337883021&filename=PM_VOL_5.pdf&type=regulation",
      authority: "Department of Posts, Government of India (via India Code)",
      sections: (postalManualVol5 as KnowledgeSection[]).map((s) => ({ ...s, heading: `Postal Manual Vol V · ${s.heading}` })),
    },
  ];
}
