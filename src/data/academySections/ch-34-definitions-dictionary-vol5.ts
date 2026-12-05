/**
 * DAK 360 — Chapter 34 — The Definitions Dictionary: Postal Manual Vol V, Ch. I
 * ─────────────────────────────────────────────────────────────────────────────
 * A v2 premium chapter, written to the PLAYBOOK.md standard.
 *
 * SPECIAL NATURE: the verbatim dictionary (Postal Manual Volume V,
 * Chapter I, Rules 1 to 57-A) IS the chapter. The reader shows it straight
 * after a three-line introduction; these two short sections follow it and
 * carry only what the cards cannot: the due-bag test and the sound-alike
 * pairs, with their traps. No stories, no study-method padding, no second
 * telling of any definition.
 *
 * Facts policy: every figure below is printed in the chapter's entry, its
 * study pack, its enrichment or its visual pack. No emoji, English only.
 */

import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = {
  lead: "Postal Manual Volume V, Chapter I — Rules 1 to 57-A, word for word. 14 marks of Paper I Part-A (7 × 2). Read the definitions first; the two short exam pages after them cover only the due-bag test and the pairs examiners swap.",
  why: "Every officer must mean the same thing by set, trip, beat, due bag and unusual mail — a wrongly classed bag or article goes to the wrong office.",
  example: "A due bag (e.g. the registered bag) is dispatched even when empty, so a missing one is hunted the same day; an unusual bag (parcel, packet, special, camp) travels only when there is something to send.",
};

export const sections: ChapterSection[] = [
  // ==========================================================================
  // SECTION 2 — the due-bag master key
  // ==========================================================================
  {
    heading: "Due bags vs unusual mails — the master key",
    source: "Postal Manual Vol V, Chapter I — Rules 26-37-A and 53",
    blocks: [
      {
        kind: "para",
        text: "One question sorts the whole bag family, and Rule 53 asks it: must this bag be dispatched even when there is nothing inside? A due bag must — its absence is an anomaly that gets hunted the same day. An unusual bag travels only when there is something to send. Learn the membership of each club and half the dictionary's bag family answers itself.",
      },
      {
        kind: "concept",
        title: "The due-bag test",
        lead: "Obligation, not content, decides the club",
        body: [
          "Due mails are all bags, articles and documents which must be dispatched daily or at regular intervals; unusual mails are parcel bags, packet bags, special bags, camp bags, telegraph bags and any other bag not included in the term 'due mail'. The registered bag is the star member of the due club — it must be prepared with its registered list whether or not a cash bag or registered articles exist.",
          "The due club: the mail bag (letter mail with unregistered parcels, in station, sorting and combined kinds); the registered bag; the transit bag, which must contain a mail list; the account bag running between a Sub-Office and its Head Office; the BO bag; and the registered packet bag where prescribed. Every bundle — labelled, registered, insured — sits outside the due family. Two symbols help: 'F' marks an SO mail bag carrying a cash bag inside the registered bag; 'P' marks the registered bag inside a mail bag.",
        ],
        points: [
          "Due club — mail bag, registered bag, transit bag, account bag, BO bag, registered packet bag where prescribed",
          "Unusual when dispatched — parcel, packet, special, camp, telegraph, cash bags",
          "A missing due bag is an anomaly hunted the same day",
          "Symbol 'F' — cash bag inside the registered bag; 'P' — registered bag inside the mail bag",
        ],
        source: "Postal Manual Vol V, Chapter I — Rules 26-37-A and 53",
        origin: "manual",
      },
      { kind: "diagram", diagramId: "ch34-due-bag-board" },
      {
        kind: "table",
        title: "The check-slip colour code",
        columns: ["Slip", "Used for", "Special marks"],
        rows: [
          ["Pink", "Ordinary paid and unpaid station bundles", "None"],
          ["White", "Ordinary sorting bundles", "Two diagonal blue lines for express; green for local articles"],
          ["Blue 'Air Mail'", "Foreign airmail bundles", "Blue slip marked Air Mail"],
          ["M.O. 70 (red)", "Money-order bundles (Form M.O. 70, red on white or Badami paper)", "Notes the number of money orders"],
        ],
        source: "Postal Manual Vol V, Chapter I, Rules 25 and 25-A",
        note: "On white sorting slips the examiner also finds a yellow strip for Rajdhani and a blue strip for Metro. The bundle thresholds ride beside the colours: station bundles above fourteen articles, territorial bundles at twenty-five and above.",
      },
      {
        kind: "concept",
        title: "The bag family's quiet numbers",
        lead: "The figures hiding inside the definitions",
        body: [
          "The airmail bag carries unregistered and registered articles under the All-Up scheme in a blue dosuti bag, and an airmail bag or air TB must not exceed 30 kg; under fifty articles without insured items or air parcels may travel in an airmail cover instead, and air parcels inside carry the label superscription 'C.A.P.' Registered articles under twenty-five go as a sealed registered bundle with the list rather than a bag; nil dispatches need no bag at all — an entry in the delivery bill suffices.",
          "A registered bundle is made when the registered articles for an office exceed two; an insured bundle when insured letters exceed one. The insured bag never travels loose — inside a parcel bag when one is made up, otherwise inside the mail bag. The telegraph cover is Form T.I. 60.",
        ],
        points: [
          "Airmail bag or air TB — never above 30 kg; air parcels flagged 'C.A.P.'",
          "Registered bundle above two articles; insured bundle above one",
          "Under 50 articles may ride in an airmail cover; nil dispatch needs only the delivery-bill entry",
          "Insured bag — inside the parcel bag or the mail bag, never loose",
        ],
        source: "Postal Manual Vol V, Chapter I — Rules 26-A, 27, 29, 31 and 39",
        origin: "manual",
      },
      {
        kind: "callout",
        tone: "exam",
        title: "The bag-family traps",
        text: "The registered bag is due even when empty; the parcel bag is never due and is unusual when dispatched — options love to swap these two. And remember which containers are 'bags' at all: every bundle — labelled, registered, insured — is treated as a single article, never as a due bag.",
      },
    ],
  },

  // ==========================================================================
  // SECTION 3 — the pairs the examiner swaps, and how to study them
  // ==========================================================================
  {
    heading: "Sound-alike pairs and the closing traps",
    source: "Postal Manual Vol V, Chapter I — the confusable definitions",
    blocks: [
      {
        kind: "para",
        text: "The dictionary's most dangerous questions never ask for one definition — they ask you to separate two that sound alike. Six pairs cover almost every trap ever set from this chapter. Learn each pair as a pair, with the memory hook, and the options lose their power.",
      },
      {
        kind: "table",
        title: "Definitions that sound alike",
        columns: ["Pair", "The difference", "Memory hook"],
        rows: [
          ["Set of a section vs set of a Mail Office", "Section sets share hours, strength and mail across both directions of the beat; Mail Office sets are numbered consecutively from zero hours, with Batch A and Batch B on alternate nights", "Section sets share; Office sets start at midnight"],
          ["Late letter vs too-late letter", "Late fee affixed within the allowed interval rides the same despatch; fee unpaid or interval passed means detention for the next despatch", "The fee rides the train"],
          ["Mis-sent vs mis-directed", "Transit error (wrong office or wrong route taken after posting) vs booking error (wrong English destination written on a vernacular article)", "Sent astray in transit, directed wrong at booking"],
          ["Station articles vs sorting articles", "Delivered from the receiving office vs sorted and forwarded by it", "Station stops; Sorting sails"],
          ["Due mail list vs sorting list", "The bags to be received and dispatched by an office or section vs the offices for which mail bags and registered bags are made up", "List of bags vs list of offices"],
          ["A order vs B order", "A orders prescribe changes in sorting lists; B orders guide subordinates on all other subjects, with 'T' prefixed for camp matters", "A alters; B briefs"],
        ],
        source: "Postal Manual Vol V, Chapter I — Rules 21-A, 21-B, 46, 47, 52-A, 56-A and 57",
        note: "Both A orders and B orders issue from the same authority — the Superintendent, RMS. The difference is subject, not power; camp-article and camp-bag disposals take the 'T'-prefixed B order.",
      },
      {
        kind: "concept",
        title: "The rarer entries worth a second look",
        lead: "Four definitions the examiner digs out of the back shelves",
        body: [
          "The Returned Letter Office, at Circle headquarters, is the network's lost-and-found: unclaimed and refused articles, and those without addresses or with undecipherable or incomplete addresses, end up there. A transit office on a line of through mail communication receives and sorts bags for offices in advance without opening them — the forward-bag device exists to reduce the number of loose bags.",
          "Read set names like a roster: the number tells the shift (Set No. 1 commences at or immediately after zero hours), the Batch letter the alternate-night rota, and suffixes such as 'Parcel', 'PSO', 'Regd. Packet' and 'TMO' the special work. A press packet contains newspapers for sale by a recognised news-agent, marked for delivery from the RMS van at the addressed railway station. Camp correspondence — letters addressed 'camp' for high officers of Government on tour — pairs with the camp bag and travels under 'T'-prefixed orders.",
        ],
        points: [
          "RLO — Circle headquarters; unclaimed, refused and unreadable-address mail",
          "Transit office — rearranges sealed bags, never their contents; forward bags cut loose-bag numbers",
          "Set suffixes — Parcel, PSO, Regd. Packet, TMO denote the special work",
          "Press packet — sale copies handed from the RMS van at the addressed station",
          "Camp correspondence — follows the tour; camp matters take the 'T'-prefixed B order",
        ],
        source: "Postal Manual Vol V, Chapter I — Rules 9-A, 12, 21-B, 45 and 56",
        origin: "manual",
      },
      { kind: "diagram", diagramId: "ch34-examined-definitions" },
      {
        kind: "callout",
        tone: "exam",
        title: "The closing traps",
        text: "A 'too late' letter is stamped 'Detained late fee not paid' and held for the next dispatch — it is neither refused nor returned to sender. A trial card is never included in a station bundle and may be forwarded by any route marked on it. And never mix the two set-numbering logics: 'A-26/Set No. 4' names a section's set; 'Nagpur RMS/1' names a Mail Office's Set No. 1, which commences at or immediately after zero hours.",
      },
    ],
  },
];
