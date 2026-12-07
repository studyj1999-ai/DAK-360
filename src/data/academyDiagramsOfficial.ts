import type { ChapterVisualPack } from "./academyDiagrams";

/**
 * Original, rule-safe visual packs for the official India Post website chapters.
 * These diagrams explain product relationships and workflows without copying
 * official screenshots, logos, tariff tables or time-sensitive page artwork.
 */
export const visualPacksOfficial: ChapterVisualPack[] = [
  {
    chapterId: "ch-35-letter-official-website",
    diagrams: [
      {
        kind: "flow",
        id: "ch35-letter-acceptance",
        title: "Letter: from writing desk to delivery",
        caption: "A conceptual learning flow; verify current product conditions against the official Letter page.",
        tone: "teal",
        steps: [
          { label: "Prepare", sub: "Message inside a suitable cover" },
          { label: "Address", sub: "Complete addressee and PIN details" },
          { label: "Pre-pay", sub: "Postage by an approved method" },
          { label: "Book", sub: "Counter or accepted posting channel" },
          { label: "Transmit", sub: "Sorting and onward dispatch" },
          { label: "Deliver", sub: "Destination office and addressee" },
        ],
      },
      {
        kind: "compare",
        id: "ch35-letter-boundary",
        title: "What makes an item a letter?",
        caption: "Use the comparison to separate letter post from open-card and parcel products.",
        tone: "violet",
        columns: [
          { label: "Letter", sub: "Closed correspondence", rows: ["Message in a cover", "Address and postage visible", "Subject to the official letter specification"] },
          { label: "Open card", sub: "Visible communication", rows: ["No sealed envelope", "Separate postcard rules", "Do not substitute card rates"] },
          { label: "Parcel", sub: "Goods / merchandise", rows: ["For items outside the letter definition", "Declaration and packaging matter", "Separate service and tariff rules"] },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "ch-36-lettercard-postcard-bookpost-official",
    diagrams: [
      {
        kind: "compare",
        id: "ch36-three-products",
        title: "Three domestic formats at one glance",
        caption: "Original study schematic based on the official Letter Card, Post Card and Book Post pages.",
        tone: "amber",
        columns: [
          { label: "Letter Card", sub: "Folded and gummed", rows: ["Message format", "Closed by flaps or an effective process", "Official size and paper conditions"] },
          { label: "Post Card", sub: "Open communication", rows: ["Rectangular card", "Address side follows its own layout", "Do not treat it as a sealed letter"] },
          { label: "Book Post", sub: "Open for examination", rows: ["Printed matter", "Cover remains examinable", "Inscription and content conditions"] },
        ],
      },
      {
        kind: "flow",
        id: "ch36-bookpost-check",
        title: "Book Post counter check",
        caption: "A learning workflow for checking eligibility before accepting an open packet.",
        tone: "emerald",
        steps: [
          { label: "Identify", sub: "Is the content eligible printed matter?" },
          { label: "Inspect", sub: "Can the packet be examined?" },
          { label: "Confirm", sub: "Inscription, cover and conditions" },
          { label: "Weigh", sub: "Apply the current specification" },
          { label: "Pre-pay", sub: "Charge the applicable postage" },
          { label: "Accept", sub: "Record and transmit" },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "ch-37-printed-matter-official-website",
    diagrams: [
      {
        kind: "hierarchy",
        id: "ch37-printed-matter-family",
        title: "Printed matter: content family",
        caption: "Conceptual grouping only; eligibility is determined by the current official specification.",
        tone: "fuchsia",
        root: { label: "Printed matter", sub: "Open and examinable postal content" },
        branches: [
          { label: "Educational", sub: "Reading and learning material", children: [{ label: "Books" }, { label: "Study publications" }] },
          { label: "Periodical", sub: "Recurring or issued material", children: [{ label: "Magazines" }, { label: "Journals" }] },
          { label: "Documents", sub: "Paper material", children: [{ label: "Reports" }, { label: "Bills / invoices" }] },
        ],
      },
      {
        kind: "flow",
        id: "ch37-printed-matter-acceptance",
        title: "Printed-matter acceptance logic",
        caption: "Use the official page for the current weight, dimensions, inscription and exclusion rules.",
        tone: "orange",
        steps: [
          { label: "Content", sub: "Recognise the printed matter" },
          { label: "Open cover", sub: "Inspection must be possible" },
          { label: "Inscription", sub: "Mark the product correctly" },
          { label: "Limits", sub: "Check weight and size" },
          { label: "Postage", sub: "Apply current rate" },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "ch-38-india-post-parcel-official",
    diagrams: [
      {
        kind: "flow",
        id: "ch38-parcel-journey",
        title: "India Post Parcel: booking to last mile",
        caption: "Original process visual based on the India Post Parcel official product page.",
        tone: "teal",
        steps: [
          { label: "Declare", sub: "Describe merchandise where required" },
          { label: "Pack", sub: "Secure the contents and inscription" },
          { label: "Pre-pay", sub: "Choose the permitted payment mode" },
          { label: "Book", sub: "Receive the accountable record" },
          { label: "Transmit", sub: "Ordinarily by surface" },
          { label: "Deliver", sub: "Addressee-specific options where available" },
        ],
      },
      {
        kind: "compare",
        id: "ch38-parcel-options",
        title: "Parcel service choices",
        caption: "Conceptual contrast; current value additions and limits must be checked on the live official page.",
        tone: "rose",
        columns: [
          { label: "Retail parcel", sub: "Individual booking", rows: ["Standard parcel stream", "Accountable article", "Current retail tariff applies"] },
          { label: "Value additions", sub: "Extra service on fee", rows: ["COD", "Insurance", "Proof of delivery", "Addressee-specific delivery"] },
          { label: "Last mile", sub: "Delivery-office induction", rows: ["Separate operational context", "Use the applicable table", "Do not merge with retail rates"] },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "ch-39-speed-post-official",
    diagrams: [
      {
        kind: "flow",
        id: "ch39-speedpost-trace",
        title: "Speed Post service chain",
        caption: "A study flow for the official Speed Post product and its tracking touchpoints.",
        tone: "violet",
        steps: [
          { label: "Book", sub: "Counter, pickup or accepted channel" },
          { label: "Label", sub: "Article identifier and service details" },
          { label: "Sort", sub: "Destination-based processing" },
          { label: "Move", sub: "Network transmission" },
          { label: "Track", sub: "Scan events create visibility" },
          { label: "Deliver", sub: "Delivery record and outcome" },
        ],
      },
      {
        kind: "compare",
        id: "ch39-speedpost-retail-contractual",
        title: "Retail and contractual reading lens",
        caption: "Keep public retail service rules separate from contract-specific arrangements.",
        tone: "amber",
        columns: [
          { label: "Retail", sub: "Public counter service", rows: ["Published conditions", "Retail tariff", "Standard public access"] },
          { label: "Contractual", sub: "Agreement-led service", rows: ["Customer-specific terms", "Volume / pickup arrangements", "Contract tariff and scope"] },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "ch-40-contractual-logistics-official",
    diagrams: [
      {
        kind: "flow",
        id: "ch40-logistics-value-chain",
        title: "Contractual logistics value chain",
        caption: "Original visual derived from the official Logistics Post service description.",
        tone: "emerald",
        steps: [
          { label: "Collect", sub: "Pickup from the customer" },
          { label: "Consolidate", sub: "FTL / LTL and network planning" },
          { label: "Move", sub: "Road, rail or air as contracted" },
          { label: "Store", sub: "Warehousing and inventory" },
          { label: "Fulfil", sub: "Pick, pack and dispatch" },
          { label: "Return", sub: "Reverse logistics where agreed" },
        ],
      },
      {
        kind: "compare",
        id: "ch40-logistics-models",
        title: "Logistics Post service layers",
        caption: "A conceptual comparison for revision; contract scope controls the actual service.",
        tone: "teal",
        columns: [
          { label: "Transport", sub: "Move the consignment", rows: ["FTL", "LTL", "Multimodal network"] },
          { label: "Operations", sub: "Handle the inventory", rows: ["Warehousing", "Fulfilment", "Pick and pack"] },
          { label: "Lifecycle", sub: "Close the loop", rows: ["Delivery visibility", "Returns", "Reverse logistics"] },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "ch-41-speed-post-24-48-official",
    diagrams: [
      {
        kind: "timeline",
        id: "ch41-24-48-service-clock",
        title: "24/48 service clock",
        caption: "Study the service promise as a route-and-eligibility question, not as a universal guarantee.",
        tone: "orange",
        events: [
          { when: "D0", label: "Booking", sub: "Accepted within the applicable window" },
          { when: "Transit", label: "Network movement", sub: "Destination class and route matter" },
          { when: "D+1 / D+2", label: "Target delivery", sub: "Only for the published eligible scope" },
          { when: "Outcome", label: "Delivery evidence", sub: "Track the event and exception" },
        ],
      },
      {
        kind: "compare",
        id: "ch41-24-48-scope",
        title: "Read the promise with its scope",
        caption: "Always pair a service-time figure with geography, booking cut-off and exceptions.",
        tone: "rose",
        columns: [
          { label: "Service target", sub: "Published time", rows: ["D+1 or D+2 wording", "Destination class", "Operational conditions"] },
          { label: "Guarantee terms", sub: "Contractual promise", rows: ["Eligible article", "Money-back conditions", "Published exceptions"] },
          { label: "Tracking", sub: "Evidence trail", rows: ["Booking scan", "Transit scan", "Delivery scan"] },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "ch-42-domestic-tariff-money-order-official",
    diagrams: [
      {
        kind: "flow",
        id: "ch42-money-order-flow",
        title: "Domestic Money Order: sender to payee",
        caption: "Original learning flow based on the official money-remittance service description.",
        tone: "emerald",
        steps: [
          { label: "Remitter", sub: "Names the person to be paid" },
          { label: "Booking office", sub: "Accepts and records the order" },
          { label: "Transmission", sub: "Order reaches the paying office" },
          { label: "Paying office", sub: "Identifies the payee" },
          { label: "Payee", sub: "Receives the amount and record" },
        ],
      },
      {
        kind: "compare",
        id: "ch42-money-order-exceptions",
        title: "Money-order outcome branches",
        caption: "Use the chapter’s official cards for the precise current rule in each branch.",
        tone: "fuchsia",
        columns: [
          { label: "Paid", sub: "Normal completion", rows: ["Payee identified", "Amount handed over", "Payment evidence recorded"] },
          { label: "Redirected", sub: "Instruction changes route", rows: ["Permitted request", "New paying office", "Record the change"] },
          { label: "Undelivered", sub: "Exception handling", rows: ["Reason recorded", "Return / reissue rule", "Follow the current procedure"] },
        ],
      },
    ],
    officialData: [],
  },
  {
    chapterId: "ch-43-international-retail-post-official",
    diagrams: [
      {
        kind: "flow",
        id: "ch43-international-counter",
        title: "International article: counter to customs",
        caption: "Original conceptual flow; the live India Post page and destination rules control current details.",
        tone: "violet",
        steps: [
          { label: "Select", sub: "Letter, parcel, EMS, packet or M Bag" },
          { label: "Address", sub: "Roman letters and Arabic figures" },
          { label: "Declare", sub: "Customs information where required" },
          { label: "Accept", sub: "Weight, size and fee checks" },
          { label: "Customs", sub: "Export screening and hand-off" },
          { label: "Deliver", sub: "Destination-country postal network" },
        ],
      },
      {
        kind: "compare",
        id: "ch43-international-families",
        title: "International product families",
        caption: "A revision map for separating international letter post, parcels, EMS, tracked packets and M Bags.",
        tone: "teal",
        columns: [
          { label: "Letter post", sub: "Correspondence and print", rows: ["Letters", "Postcards", "Printed papers", "Blind literature"] },
          { label: "Goods / speed", sub: "Higher-service pathways", rows: ["Air parcel", "EMS", "International tracked packet"] },
          { label: "M Bag", sub: "Bulk print to one addressee", rows: ["Newspapers", "Periodicals", "Books and similar printed matter"] },
        ],
      },
    ],
    officialData: [],
  },
];
