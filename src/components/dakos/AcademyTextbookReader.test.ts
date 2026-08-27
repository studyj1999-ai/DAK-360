import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { decodeBlueprint, extractChapterFactCards, extractDefinitionStudyCards, formatChapterNoteBody, groupOfficialStudyBlocks, guideSourceTableForTopic, normalizeOfficialStudyText, officialSourceTextForDisplay, organisationReaderSectionOrder, readerSectionOrder, structureOfficialStudyText } from "./AcademyTextbookReader";

function visualData(visualData: string) {
  return {
    id: "visual-test",
    topicId: "p1-organisation",
    sourceDocumentId: "dop-current-organisation",
    visualKind: "hierarchy",
    title: "Test visual",
    visualData,
    sourceBasis: "Test source boundary",
    verificationStatus: "current_source_verified",
    sortOrder: 1,
  };
}

const guideSource = readFileSync(new URL("../../../backend-go/internal/academy/paper_i_opening_guide_excerpts.go", import.meta.url), "utf8");
const currentProductsSource = readFileSync(new URL("../../../backend-go/internal/academy/current_products_services_sources.go", import.meta.url), "utf8");
const manualDefinitionsSource = readFileSync(new URL("../../../backend-go/internal/academy/manual_syllabus_excerpts.go", import.meta.url), "utf8");
const academySeedSource = readFileSync(new URL("../../../backend-go/internal/academy/seed.go", import.meta.url), "utf8");

function goRawConstant(source: string, name: string) {
	const prefix = `const ${name} = \``;
	const start = source.indexOf(prefix);
	if (start < 0) throw new Error(`missing ${name}`);
	const valueStart = start + prefix.length;
	const end = source.indexOf("`", valueStart);
	if (end < 0) throw new Error(`unterminated ${name}`);
	return source.slice(valueStart, end);
}

function normalizedSourceText(value: string) {
	return value.replace(/\s+/g, " ").trim();
}

function sourceWords(value: string) {
	return (value.toLowerCase().match(/[a-z0-9&.-]+/g) ?? []).map((word) => word.replace(/[.]+$/, ""));
}

describe("decodeBlueprint", () => {
		it("keeps the learner reader to official text only until an explanation is explicitly requested", () => {
			expect(readerSectionOrder).toEqual(["official"]);
				expect(organisationReaderSectionOrder).toEqual(["official"]);
			const readerSource = readFileSync(new URL("./AcademyTextbookReader.tsx", import.meta.url), "utf8");
			expect(readerSource).toContain('<h2 className="text-lg font-extrabold">Official study text</h2>');
			expect(readerSource).not.toContain('<h2 className="text-lg font-extrabold">Explanation</h2>');
			expect(readerSource).not.toContain("Practice after reading");
			expect(readerSource).not.toContain("Visual connections for difficult concepts");
			expect(readerSource).toContain("topicVisuals.map");
			expect(readerSource).toContain("Field operations study sequence: visual map first");
			expect(readerSource).toContain("<OfficialStudyText text={displayText} />");
			expect(readerSource).toContain("const displayText = officialSourceTextForDisplay");
		});

		it("renders stored point-wise note syntax as clean reader bullets", () => {
			expect(formatChapterNoteBody("- **Current layer:** official page\n- **Historic layer:** guide")).toBe("• Current layer: official page\n• Historic layer: guide");
		});

		it("keeps every official word while presenting clause titles as dark headings and source fragments without generated list numbers", () => {
			const blocks = structureOfficialStudyText("1. Control – The Postal Department is under administrative control. The DG also functions as Chairman.\n\n2. Types of Offices – Post Offices are divided into three classes.");

			expect(blocks).toEqual([
				{ heading: "1. Control –", points: ["The Postal Department is under administrative control.", "The DG also functions as Chairman."] },
				{ heading: "2. Types of Offices –", points: ["Post Offices are divided into three classes."] },
			]);
			const readerSource = readFileSync(new URL("./AcademyTextbookReader.tsx", import.meta.url), "utf8");
			expect(readerSource).toContain('className="whitespace-pre-line break-words [overflow-wrap:anywhere]"');
			expect(readerSource).toContain("[overflow-wrap:anywhere]");
			expect(readerSource).toContain("break-words");
			expect(readerSource).not.toContain('grid-cols-[1.35rem_1fr]');
			expect(readerSource).not.toContain('point.replace(/^\\d+\\.\\s*/, "")');
		});

		it("repairs source-PDF line wraps so displayed official points are complete sentences", () => {
			expect(normalizeOfficialStudyText("These offices work for one\n\nshift only from 10:00 to 17.00 hours.")).toBe("These offices work for one shift only from 10:00 to 17.00 hours.");
			expect(normalizeOfficialStudyText("The Director-General may extend\nthe working hours of any post office.")).toBe("The Director-General may extend the working hours of any post office.");
		});

		it("keeps short source-list fields with the preceding rule instead of turning them into separate cards", () => {
			const grouped = groupOfficialStudyBlocks("Mails for Defence Services Personnel – The following particulars should be furnished.\n\nNo.\n\nRank\n\nName\n\nUnit");
			expect(grouped).toHaveLength(1);
			expect(grouped[0]?.block.points.join(" ")).toContain("No. Rank Name Unit");
		});

		it("renders the supplied Organisation, Business Hours and Domestic Tariff schedules as responsive source tables rather than flattened text", () => {
			const circles = guideSourceTableForTopic("p1-organisation");
			const businessHours = guideSourceTableForTopic("p1-business-hours");
			const domesticTariff = guideSourceTableForTopic("p1-products-services");

			expect(circles?.columns).toEqual(["Circle", "Jurisdiction", "Head Quarters"]);
			expect(circles?.rows).toContainEqual(["16. West Bengal", "West Bengal, Andaman and Nicobar Islands and Sikkim", "Calcutta-700001."]);
			expect(businessHours?.columns).toEqual(["Business", "Hours"]);
			expect(businessHours?.rows[0]?.[1]).toBe("During the entire working hour of the office.");
			expect(domesticTariff?.columns).toEqual(["Item Category", "Description", "Rate"]);
			expect(domesticTariff?.rows).toContainEqual(["Gyan Post", "Upto 300 grams", "₹ 20/-"]);
			const readerSource = readFileSync(new URL("./AcademyTextbookReader.tsx", import.meta.url), "utf8");
			expect(readerSource).toContain("GuideSourceTableView");
			expect(readerSource).toContain("overflow-x-auto");
		});

		it("replaces each displayed source table instead of rendering a second flattened source copy", () => {
			const organisation = `ORGANISATION\n\nCircle                    Jurisdiction                      Head Quarters\n1. Andhra Pradesh            Andhra Pradesh and Yanam          Hyderabad-500001\n16. West Bengal              West Bengal, Andaman and\n                               Nicobar Islands and Sikkim        Calcutta-700001.\n\n       (ii) In each Circle there are a number of Postal Divisions.`;
			const businessHours = `5.Normal week days.- (i) The business hours are generally as indicated below.\nFor Reference and enquiries, sale of the During the entire working hour of the office.\npostage stamps and stationery and grant of\ncertificate of posting\nFor issue of money orders, sale and payment of For about five hours (One Saturdays for three\ntelephone bills. Etc.\n      (ii) Post Offices in charge of extra-departmental agents are kept open.`;

			const organisationDisplay = officialSourceTextForDisplay("p1-organisation", organisation);
			const businessHoursDisplay = officialSourceTextForDisplay("p1-business-hours", businessHours);
			const domesticTariff = `Domestic Tariff\n\nThe following rates of postage shall be chargeable on below mentioned items:\n\nItem Category | Description | Rate\nLetters | Weight not exceeding twenty grams | ₹ 5/-\nBetween 301 to 500 gms | ₹ 25/-\n\nNote: For registered newspapers, packets shall not be delivered at any addressee's residence but shall be given to a recognized agent at the post office.`;
			const domesticTariffDisplay = officialSourceTextForDisplay("p1-products-services", domesticTariff);

			expect(organisationDisplay).not.toContain("Circle                    Jurisdiction");
			expect(organisationDisplay).not.toContain("16. West Bengal");
			expect(organisationDisplay).toContain("(ii) In each Circle");
			expect(businessHoursDisplay).not.toContain("For Reference and enquiries");
			expect(businessHoursDisplay).not.toContain("telephone bills. Etc.");
			expect(businessHoursDisplay).toContain("(ii) Post Offices in charge");
			expect(domesticTariffDisplay).not.toContain("Item Category | Description | Rate");
			expect(domesticTariffDisplay).not.toContain("Between 301 to 500 gms | ₹ 25/-");
			expect(domesticTariffDisplay).toContain("[[DAK_SOURCE_TABLE:p1-products-services]]");
			expect(domesticTariffDisplay).toContain("Note: For registered newspapers");
			expect(officialSourceTextForDisplay("p1-address", "26. Particulars to be furnished.")).toBe("26. Particulars to be furnished.");
		});

		it("keeps every rendered Guide table cell source-faithful while retaining adjacent official wording exactly once", () => {
			const organisationSource = goRawConstant(guideSource, "paperIGuideOrganisation");
			const businessHoursSource = goRawConstant(guideSource, "paperIGuideBusinessHours");
			const domesticTariffSource = goRawConstant(currentProductsSource, "currentProductsAndServicesSources");
			const organisationTable = guideSourceTableForTopic("p1-organisation")!;
			const businessHoursTable = guideSourceTableForTopic("p1-business-hours")!;
			const domesticTariffTable = guideSourceTableForTopic("p1-products-services")!;
			const organisationWords = new Set(sourceWords(organisationSource));
			const businessHoursWords = new Set(sourceWords(businessHoursSource));
			const domesticTariffWords = new Set(sourceWords(domesticTariffSource));

			for (const cell of organisationTable.rows.flat()) {
				for (const word of sourceWords(cell)) expect(organisationWords).toContain(word);
			}
			for (const cell of businessHoursTable.rows.flat()) {
				for (const word of sourceWords(cell)) expect(businessHoursWords).toContain(word);
			}
			for (const cell of [...domesticTariffTable.columns, ...domesticTariffTable.rows.flat()]) {
				for (const word of sourceWords(cell)) expect(domesticTariffWords).toContain(word);
			}

			const organisationDisplay = officialSourceTextForDisplay("p1-organisation", organisationSource);
			const businessHoursDisplay = officialSourceTextForDisplay("p1-business-hours", businessHoursSource);
			const domesticTariffDisplay = officialSourceTextForDisplay("p1-products-services", domesticTariffSource);
			expect(organisationDisplay).toContain("For purposes of administration");
			expect(organisationDisplay).toContain("Note :- The Head of the Army Postal Services");
			expect(organisationDisplay).toContain("2. Types of Offices");
			expect(organisationDisplay).not.toContain("Circle                    Jurisdiction                      Head Quarters");
			expect(businessHoursDisplay).toContain("5.Normal week days");
			expect(businessHoursDisplay).toContain("(ii) Post Offices in charge of extra-departmental agents");
			expect(businessHoursDisplay).toContain("7. Business done on Sundays and P.O. holidays");
			expect(businessHoursDisplay).not.toContain("For Reference and enquiries, sale of the During the entire working hour");
			expect(domesticTariffDisplay).toContain("The following rates of postage shall be chargeable on below mentioned items:");
			expect(domesticTariffDisplay).toContain("Note: For registered newspapers");
			expect(domesticTariffDisplay).toContain("Note: The rates for Gyan Post are exclusive of applicable taxes.");
			expect(domesticTariffDisplay).not.toContain("Item Category | Description | Rate");
		});

	it("extracts direct official scheme facts into colourful compact-card data", () => {
		expect(extractChapterFactCards("- **Age:** 18–70 years\n- **Annual premium:** ₹20\n- **Benefit:** ₹2 lakh for death or permanent total disability\n\nOnly use this prose for an exception.")).toEqual([
			{ label: "Age", value: "18–70 years" },
			{ label: "Annual premium", value: "₹20" },
			{ label: "Benefit", value: "₹2 lakh for death or permanent total disability" },
		]);
	});

	it("normalizes legacy string nodes and preserves a source-governed APS note", () => {
    const blueprint = decodeBlueprint(visualData(JSON.stringify({
      eyebrow: "Current organisation view · first-party source",
      currentBoundary: "Current source boundary",
      historicalBoundary: "Historical source boundary",
      layers: [
        { label: "Legacy", nodes: ["Postal / RMS Divisions"] },
        { label: "Base Circle — APS", nodes: [{ title: "Army Postal Service", note: "Supports Armed Forces postal communication." }] },
      ],
    })));

    expect(blueprint.layers).toEqual([
      { label: "Legacy", nodes: [{ title: "Postal / RMS Divisions" }] },
      { label: "Base Circle — APS", nodes: [{ title: "Army Postal Service", note: "Supports Armed Forces postal communication." }] },
    ]);
    expect(blueprint.currentBoundary).toBe("Current source boundary");
		expect(blueprint.historicalBoundary).toBe("Historical source boundary");
	});

		it("preserves the Organisation full-page tree layout and current field-administration labels", () => {
		const blueprint = decodeBlueprint(visualData(JSON.stringify({
			layout: "tree",
			currentBoundary: "Circle → Region / PMG → Postal / RMS Division.",
			layers: [
				{ label: "Circle / Circle Office — CPMG", nodes: [{ title: "Circle", note: "Headed by CPMG." }] },
				{ label: "Regional / PMG layer", nodes: [{ title: "Region / Regional Office — PMG", note: "Headed by Postmaster General." }] },
				{ label: "Divisional Office layer", nodes: [{ title: "Postal Division / Divisional Office", note: "Field unit under Region." }] },
			],
		})));

		expect(blueprint.layout).toBe("tree");
		expect(blueprint.layers.map((layer) => layer.label)).toContain("Divisional Office layer");
			expect(blueprint.currentBoundary).toContain("Region / PMG");
		});

		it("keeps the user-approved official chart image and Postal Services Board list in backend visual data", () => {
			const blueprint = decodeBlueprint(visualData(JSON.stringify({
				imageUrl: "https://www.indiapost.gov.in/images/aboutus/OrganizationChart.jpg",
				imageAlt: "Official Department of Posts Organisational Structure as on 1 January 2025",
				officialListTitle: "Postal Services Board",
				officialListItems: ["Shri Subrat Das, Secretary, Department of Posts & Chairperson, Postal Services Board, Postal Services Board"],
				currentBoundary: "Current official chart as on 01.01.2025.",
			})));

			expect(blueprint.imageUrl).toContain("OrganizationChart.jpg");
			expect(blueprint.officialListTitle).toBe("Postal Services Board");
			expect(blueprint.officialListItems).toHaveLength(1);
			expect(blueprint.layers).toEqual([]);
		});

		it("keeps the manually numbered Postal Services Board panel out of an ordered-list container", () => {
			const readerSource = readFileSync(new URL("./AcademyTextbookReader.tsx", import.meta.url), "utf8");

			expect(readerSource).toContain('<ul className="mt-2 grid list-none gap-1.5 p-0 text-xs leading-5 text-foreground sm:grid-cols-2">');
			expect(readerSource).not.toContain('<ol className="mt-2 grid gap-1.5 text-xs leading-5 text-foreground sm:grid-cols-2"><>{blueprint.officialListItems');
		});

		it("keeps dense official charts in their direct source form with a landscape close-reading treatment", () => {
			const readerSource = readFileSync(new URL("./AcademyTextbookReader.tsx", import.meta.url), "utf8");

			expect(readerSource).toContain("Landscape study sheet · native source resolution");
			expect(readerSource).toContain("rotate your phone to landscape and swipe the sheet horizontally");
			expect(readerSource).toContain('visual.id === "visual-p1-organisation-functional-units-2022-image" ? 1818 : 1755');
		});

		it("returns an empty safe shape when a visual payload is invalid", () => {
		expect(decodeBlueprint(visualData("not-json"))).toEqual({ layers: [] });
	});

	it("preserves detailed product-booking nodes and the current-versus-historical boundary", () => {
		const blueprint = decodeBlueprint(visualData(JSON.stringify({
			currentBoundary: "Use a current tariff source before booking.",
			historicalBoundary: "Do not use old franking terms as live instructions.",
			layers: [
				{ label: "Prepay", nodes: [{ title: "Current payment check", note: "Confirm an accepted payment method." }] },
				{ label: "Present article", nodes: ["Address, packing and declaration conditions"] },
			],
		})));

		expect(blueprint.layers[0]?.nodes[0]).toEqual({ title: "Current payment check", note: "Confirm an accepted payment method." });
		expect(blueprint.layers[1]?.nodes[0]).toEqual({ title: "Address, packing and declaration conditions" });
		expect(blueprint.currentBoundary).toContain("current tariff");
		expect(blueprint.historicalBoundary).toContain("franking");
	});

	it("keeps a current parcel booking map and a multi-stage Money Order exception route readable", () => {
		const parcel = decodeBlueprint(visualData(JSON.stringify({
			eyebrow: "Current India Post Parcel (Retail) map · tariff effective 1 August 2026",
			currentBoundary: "Use the linked current Parcel (Retail) page before booking.",
			layers: [
				{ label: "1. Classify the item", nodes: [{ title: "Parcel product test", note: "Check current dimensions and weight." }] },
				{ label: "4. Book and retain record", nodes: ["Accountable booking"] },
			],
		})));
		const moneyOrder = decodeBlueprint(visualData(JSON.stringify({
			layers: [
				{ label: "1. Remit", nodes: [{ title: "Issue Money Order", note: "Current maximum is source-dated." }] },
				{ label: "4. Handle an exception", nodes: [{ title: "Refusal, not found or death", note: "Follow the distinct return route." }] },
			],
		})));

		expect(parcel.currentBoundary).toContain("Parcel (Retail)");
		expect(parcel.historicalBoundary).toBeUndefined();
		expect(parcel.layers[1]?.nodes[0]).toEqual({ title: "Accountable booking" });
		expect(moneyOrder.layers).toHaveLength(2);
		expect(moneyOrder.layers[1]?.label).toContain("exception");
	});

	it("retains the two induction routes and a compact four-stage map for Parcel Last Mile", () => {
		const lastMile = decodeBlueprint(visualData(JSON.stringify({
			eyebrow: "Current local last-mile product · tariff effective 1 August 2026",
			currentBoundary: "Use the current product page before induction.",
			layers: [
				{ label: "1. Confirm the use case", nodes: ["Bulk / contractual customer"] },
				{ label: "2. Choose the local induction point", nodes: ["Delivery Office", "Parcel hub or processing centre"] },
				{ label: "3. Check the article and additions", nodes: [{ title: "Maximum 5 kg", note: "Current maximum permissible weight." }] },
				{ label: "4. Apply the matching tariff", nodes: ["Delivery-office induction", "Hub / centre induction"] },
			],
		})));

		expect(lastMile.layers).toHaveLength(4);
		expect(lastMile.layers[1]?.nodes).toHaveLength(2);
		expect(lastMile.layers[3]?.nodes.map((node) => node.title)).toEqual(["Delivery-office induction", "Hub / centre induction"]);
	});

		it("keeps the richer bounded RMS visual curriculum readable without treating it as a current SOP", () => {
		const rms = decodeBlueprint(visualData(JSON.stringify({
			eyebrow: "Historical Manual VII study map · Chapter II and Rule 138",
			historicalBoundary: "Historical/manual-rule syllabus text, not a current local operating instruction.",
			layers: [
				{ label: "1. Shared manual-rule frame", nodes: [{ title: "Common rule coverage", note: "Applies alike unless context makes a rule inapplicable." }] },
				{ label: "2. Transit Section record rhythm", nodes: [{ title: "In / out trip bundles", note: "Separate monthly bundles." }] },
				{ label: "3. Mail Office record rhythm", nodes: [{ title: "Daily work-paper bundles", note: "Name and date-stamp, then monthly office bundle." }] },
				{ label: "4. Exam distinction", nodes: ["Use the cited unit and rule"] },
			],
		})));

		expect(rms.historicalBoundary).toContain("not a current");
		expect(rms.layers).toHaveLength(4);
		expect(rms.layers[1]?.nodes[0]?.title).toBe("In / out trip bundles");
			expect(rms.layers[3]?.nodes[0]).toEqual({ title: "Use the cited unit and rule" });
		});

		it("decodes compact source-bound tariff tables while rejecting malformed rate rows", () => {
			const blueprint = decodeBlueprint(visualData(JSON.stringify({
				currentBoundary: "Rates are source-dated and must be rechecked before booking.",
				tariffTables: [
					{ title: "India Post Parcel — Retail", columns: ["Weight", "Local", "Other States"], rows: [["Up to 500 g", "₹28", "₹72"], ["Invalid", "₹0"]], note: "GST applies as stated on the source." },
				],
			})));

			expect(blueprint.tariffTables).toEqual([{
				title: "India Post Parcel — Retail",
				columns: ["Weight", "Local", "Other States"],
				rows: [["Up to 500 g", "₹28", "₹72"]],
				note: "GST applies as stated on the source.",
			}]);
			expect(blueprint.currentBoundary).toContain("source-dated");
		});

		it("turns every Definitions source rule into a colourful-card record without dropping lettered or deleted entries", () => {
			const definitions = goRawConstant(manualDefinitionsSource, "manualVDefinitionsRules1To57");
			const cards = extractDefinitionStudyCards(definitions);
			const lexicalWords = (value: string) => value.toLowerCase().match(/[a-z0-9]+(?:-[a-z0-9]+)*/g) ?? [];
			const renderedWords = new Set(lexicalWords(cards.map((card) => `${card.rule}. ${card.title}. ${card.body}`).join(" ")));

			expect(cards[0]).toMatchObject({ rule: "1", title: "Postmaster-General", isDeleted: false });
			expect(cards.find((card) => card.rule === "5-A")).toMatchObject({ title: "V-SAT Stations", isDeleted: false });
			expect(cards.find((card) => card.rule === "52-A")).toMatchObject({ title: "Due Mail and Sorting List", isDeleted: false });
			expect(cards.find((card) => card.rule === "3")).toMatchObject({ title: "Deleted", isDeleted: true });
			for (const word of lexicalWords(definitions)) expect(renderedWords).toContain(word);
		});

		it("keeps every active Paper II chapter anchored to an official extract and a source-bounded visual study map", () => {
			const activePaperIITopics = [...academySeedSource.matchAll(/\{"(p2-[^"]+)", p2,/g)].map((match) => match[1]);
			const materialTopics = [...academySeedSource.matchAll(/TopicID: "(p2-[^"]+)",\n\s*OfficialExtract:/g)].map((match) => match[1]);
			const visualTopics = [...academySeedSource.matchAll(/TopicID: "(p2-[^"]+)", SourceDocumentID:/g)].map((match) => match[1]);

			expect(activePaperIITopics).toEqual(["p2-delivery-mails", "p2-head-postman", "p2-rms-mail-guard"]);
			for (const topicId of activePaperIITopics) {
				expect(materialTopics).toContain(topicId);
				expect(visualTopics).toContain(topicId);
			}
			expect(academySeedSource).toContain("historical_source_verified");
			expect(academySeedSource).toContain("source_declared");
		});
	});
