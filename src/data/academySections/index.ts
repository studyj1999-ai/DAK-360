/**
 * DAK 360 — Academy Sections (v2 premium chapters)
 * ─────────────────────────────────────────────────────────────────────
 * One file per chapter, written to the PLAYBOOK.md standard: properly
 * ordered, website content woven where it belongs, outdated book facts
 * replaced (never hidden), sub-headings as explained concept cards, no
 * repetition. The registry attaches each chapter's `sections` and `brief`
 * to its AcademyChapter entry at load time — academyChapters.ts itself is
 * never edited per chapter.
 *
 * Chapters are converted progressively; a chapter without an entry here
 * keeps its legacy rendering until its file lands.
 */

import type { AcademyChapter, ChapterBrief, ChapterSection } from "../academyChapters";

import { brief as ch01Brief, sections as ch01Sections } from "./ch-01-organization-types-of-offices";
import { brief as ch02Brief, sections as ch02Sections } from "./ch-02-postal-articles-definition-types";
import { brief as ch03Brief, sections as ch03Sections } from "./ch-03-registration-of-articles";
import { brief as ch04Brief, sections as ch04Sections } from "./ch-04-postage-payment-methods";
import { brief as ch05Brief, sections as ch05Sections } from "./ch-05-conditions-for-transmission";
import { brief as ch06Brief, sections as ch06Sections } from "./ch-06-posting-and-delivery";
import { brief as ch07Brief, sections as ch07Sections } from "./ch-07-redirection-and-return";
import { brief as ch08Brief, sections as ch08Sections } from "./ch-08-insurance-of-articles";
import { brief as ch09Brief, sections as ch09Sections } from "./ch-09-parcel-post-inland";
import { brief as ch10Brief, sections as ch10Sections } from "./ch-10-money-order-service";
import { brief as ch11Brief, sections as ch11Sections } from "./ch-11-sb-account-opening";
import { brief as ch12Brief, sections as ch12Sections } from "./ch-12-sb-operations-closure";
import { brief as ch13Brief, sections as ch13Sections } from "./ch-13-recurring-deposit-rd";
import { brief as ch14Brief, sections as ch14Sections } from "./ch-14-time-deposit-td";
import { brief as ch15Brief, sections as ch15Sections } from "./ch-15-monthly-income-scheme-mis";
import { brief as ch16Brief, sections as ch16Sections } from "./ch-16-senior-citizen-scss";
import { brief as ch17Brief, sections as ch17Sections } from "./ch-17-national-savings-certificate-nsc";
import { brief as ch18Brief, sections as ch18Sections } from "./ch-18-kisan-vikas-patra-kvp";
import { brief as ch19Brief, sections as ch19Sections } from "./ch-19-sukanya-samriddhi-ssy";
import { brief as ch20Brief, sections as ch20Sections } from "./ch-20-public-provident-fund-ppf";
import { brief as ch21Brief, sections as ch21Sections } from "./ch-21-rms-operations-mail-transmission";
import { brief as ch22Brief, sections as ch22Sections } from "./ch-22-sorting-and-dispatch";
import { brief as ch23Brief, sections as ch23Sections } from "./ch-23-postman-duties-delivery";
import { brief as ch24Brief, sections as ch24Sections } from "./ch-24-mail-guard-responsibilities";
import { brief as ch25Brief, sections as ch25Sections } from "./ch-25-mail-bags-transit-network";
import { brief as ch26Brief, sections as ch26Sections } from "./ch-26-head-postman-postman-book";
import { brief as ch27Brief, sections as ch27Sections } from "./ch-27-letterbox-beat-village-postman";
import { brief as ch28Brief, sections as ch28Sections } from "./ch-28-business-hours-night-mobile-offices";
import { brief as ch29Brief, sections as ch29Sections } from "./ch-29-methods-of-address-certificate-of-posting";
import { brief as ch30Brief, sections as ch30Sections } from "./ch-30-post-boxes-post-bags-window-delivery";
import { brief as ch31Brief, sections as ch31Sections } from "./ch-31-official-postal-articles-service-stamps";
import { brief as ch32Brief, sections as ch32Sections } from "./ch-32-prohibited-articles-complete-list";
import { brief as ch33Brief, sections as ch33Sections } from "./ch-33-products-services-india-post";
import { brief as ch34Brief, sections as ch34Sections } from "./ch-34-definitions-dictionary-vol5";
import { brief as ch35Brief, sections as ch35Sections } from "./ch-35-letter-official-website";
import { brief as ch36Brief, sections as ch36Sections } from "./ch-36-lettercard-postcard-bookpost-official";
import { brief as ch37Brief, sections as ch37Sections } from "./ch-37-printed-matter-official-website";
import { brief as ch38Brief, sections as ch38Sections } from "./ch-38-india-post-parcel-official";
import { brief as ch39Brief, sections as ch39Sections } from "./ch-39-speed-post-official";
import { brief as ch40Brief, sections as ch40Sections } from "./ch-40-contractual-logistics-official";
import { brief as ch41Brief, sections as ch41Sections } from "./ch-41-speed-post-24-48-official";
import { brief as ch42Brief, sections as ch42Sections } from "./ch-42-domestic-tariff-money-order-official";
import { brief as ch43Brief, sections as ch43Sections } from "./ch-43-international-retail-post-official";

/** chapterId → its premium rewrite. */
const REGISTRY: Record<string, { brief?: ChapterBrief; sections: ChapterSection[] }> = {
  "ch-01-organization-types-of-offices": { brief: ch01Brief, sections: ch01Sections },
  "ch-02-postal-articles-definition-types": { brief: ch02Brief, sections: ch02Sections },
  "ch-03-registration-of-articles": { brief: ch03Brief, sections: ch03Sections },
  "ch-04-postage-payment-methods": { brief: ch04Brief, sections: ch04Sections },
  "ch-05-conditions-for-transmission": { brief: ch05Brief, sections: ch05Sections },
  "ch-06-posting-and-delivery": { brief: ch06Brief, sections: ch06Sections },
  "ch-07-redirection-and-return": { brief: ch07Brief, sections: ch07Sections },
  "ch-08-insurance-of-articles": { brief: ch08Brief, sections: ch08Sections },
  "ch-09-parcel-post-inland": { brief: ch09Brief, sections: ch09Sections },
  "ch-10-money-order-service": { brief: ch10Brief, sections: ch10Sections },
  "ch-11-sb-account-opening": { brief: ch11Brief, sections: ch11Sections },
  "ch-12-sb-operations-closure": { brief: ch12Brief, sections: ch12Sections },
  "ch-13-recurring-deposit-rd": { brief: ch13Brief, sections: ch13Sections },
  "ch-14-time-deposit-td": { brief: ch14Brief, sections: ch14Sections },
  "ch-15-monthly-income-scheme-mis": { brief: ch15Brief, sections: ch15Sections },
  "ch-16-senior-citizen-scss": { brief: ch16Brief, sections: ch16Sections },
  "ch-17-national-savings-certificate-nsc": { brief: ch17Brief, sections: ch17Sections },
  "ch-18-kisan-vikas-patra-kvp": { brief: ch18Brief, sections: ch18Sections },
  "ch-19-sukanya-samriddhi-ssy": { brief: ch19Brief, sections: ch19Sections },
  "ch-20-public-provident-fund-ppf": { brief: ch20Brief, sections: ch20Sections },
  "ch-21-rms-operations-mail-transmission": { brief: ch21Brief, sections: ch21Sections },
  "ch-22-sorting-and-dispatch": { brief: ch22Brief, sections: ch22Sections },
  "ch-23-postman-duties-delivery": { brief: ch23Brief, sections: ch23Sections },
  "ch-24-mail-guard-responsibilities": { brief: ch24Brief, sections: ch24Sections },
  "ch-25-mail-bags-transit-network": { brief: ch25Brief, sections: ch25Sections },
  "ch-26-head-postman-postman-book": { brief: ch26Brief, sections: ch26Sections },
  "ch-27-letterbox-beat-village-postman": { brief: ch27Brief, sections: ch27Sections },
  "ch-28-business-hours-night-mobile-offices": { brief: ch28Brief, sections: ch28Sections },
  "ch-29-methods-of-address-certificate-of-posting": { brief: ch29Brief, sections: ch29Sections },
  "ch-30-post-boxes-post-bags-window-delivery": { brief: ch30Brief, sections: ch30Sections },
  "ch-31-official-postal-articles-service-stamps": { brief: ch31Brief, sections: ch31Sections },
  "ch-32-prohibited-articles-complete-list": { brief: ch32Brief, sections: ch32Sections },
  "ch-33-products-services-india-post": { brief: ch33Brief, sections: ch33Sections },
  "ch-34-definitions-dictionary-vol5": { brief: ch34Brief, sections: ch34Sections },
  "ch-35-letter-official-website": { brief: ch35Brief, sections: ch35Sections },
  "ch-36-lettercard-postcard-bookpost-official": { brief: ch36Brief, sections: ch36Sections },
  "ch-37-printed-matter-official-website": { brief: ch37Brief, sections: ch37Sections },
  "ch-38-india-post-parcel-official": { brief: ch38Brief, sections: ch38Sections },
  "ch-39-speed-post-official": { brief: ch39Brief, sections: ch39Sections },
  "ch-40-contractual-logistics-official": { brief: ch40Brief, sections: ch40Sections },
  "ch-41-speed-post-24-48-official": { brief: ch41Brief, sections: ch41Sections },
  "ch-42-domestic-tariff-money-order-official": { brief: ch42Brief, sections: ch42Sections },
  "ch-43-international-retail-post-official": { brief: ch43Brief, sections: ch43Sections },
};

/** Attach every registered rewrite onto its chapter object (in place). */
export function attachAcademySections(chapters: AcademyChapter[]): void {
  for (const chapter of chapters) {
    const entry = REGISTRY[chapter.id];
    if (!entry) continue;
    chapter.sections = entry.sections;
    if (entry.brief) chapter.brief = entry.brief;
  }
}
