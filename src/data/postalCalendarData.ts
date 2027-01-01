/**
 * DAK 360 — Postal Calendar 2026
 * India Post holiday calendar with RH, restricted holidays, and important dates
 */

export interface HolidayEntry {
  date: string;
  day: string;
  name: string;
  type: "Gazetted" | "Restricted" | "Postal Holiday" | "Exam Date" | "Important Date";
  circle?: string;
  notes?: string;
}

export const postalCalendar2026: HolidayEntry[] = [
  // Gazetted Holidays (National)
  { date: "2026-01-01", day: "Thursday", name: "New Year's Day", type: "Restricted" },
  { date: "2026-01-14", day: "Wednesday", name: "Makara Sankranti / Pongal", type: "Restricted" },
  { date: "2026-01-23", day: "Friday", name: "Netaji Subhas Chandra Bose Jayanti", type: "Restricted" },
  { date: "2026-01-26", day: "Monday", name: "Republic Day", type: "Gazetted" },
  { date: "2026-02-12", day: "Thursday", name: "Guru Ravidas Jayanti", type: "Restricted" },
  { date: "2026-02-14", day: "Saturday", name: "Valentine's Day", type: "Restricted" },
  { date: "2026-02-19", day: "Thursday", name: "Chhatrapati Shivaji Maharaj Jayanti", type: "Restricted" },
  { date: "2026-02-26", day: "Thursday", name: "Swami Dayananda Saraswati Jayanti", type: "Restricted" },
  { date: "2026-03-07", day: "Saturday", name: "Maha Shivaratri", type: "Gazetted" },
  { date: "2026-03-17", day: "Tuesday", name: "Holi", type: "Gazetted" },
  { date: "2026-03-18", day: "Wednesday", name: "Holi (2nd Day)", type: "Restricted" },
  { date: "2026-03-25", day: "Wednesday", name: "Ram Navami", type: "Restricted" },
  { date: "2026-03-29", day: "Sunday", name: "Mahavir Jayanti", type: "Restricted" },
  { date: "2026-04-01", day: "Wednesday", name: "Annual Accounts Closing", type: "Postal Holiday", notes: "All post offices closed for annual accounts closing" },
  { date: "2026-04-03", day: "Friday", name: "Good Friday", type: "Gazetted" },
  { date: "2026-04-10", day: "Friday", name: "Mahavir Jayanti", type: "Gazetted" },
  { date: "2026-04-14", day: "Tuesday", name: "Ambedkar Jayanti", type: "Gazetted" },
  { date: "2026-04-14", day: "Tuesday", name: "Vaisakhi / Tamil New Year / Bihu", type: "Restricted" },
  { date: "2026-04-15", day: "Wednesday", name: "Bengali New Year / Vishu", type: "Restricted" },
  { date: "2026-05-01", day: "Friday", name: "Labour Day / Maharashtra Day", type: "Restricted" },
  { date: "2026-05-09", day: "Saturday", name: "Birthday of Rabindranath Tagore", type: "Restricted" },
  { date: "2026-05-21", day: "Thursday", name: "Buddha Purnima", type: "Restricted" },
  { date: "2026-07-06", day: "Monday", name: "Eid al-Adha (Bakrid)", type: "Gazetted" },
  { date: "2026-07-07", day: "Tuesday", name: "Muharram", type: "Restricted" },
  { date: "2026-08-15", day: "Saturday", name: "Independence Day", type: "Gazetted" },
  { date: "2026-08-16", day: "Sunday", name: "Parsi New Year", type: "Restricted" },
  { date: "2026-08-19", day: "Wednesday", name: "Janmashtami", type: "Restricted" },
  { date: "2026-09-05", day: "Saturday", name: "Teachers' Day", type: "Restricted" },
  { date: "2026-09-10", day: "Thursday", name: "Ganesh Chaturthi", type: "Restricted" },
  { date: "2026-09-21", day: "Monday", name: "Milad-un-Nabi", type: "Gazetted" },
  { date: "2026-10-02", day: "Friday", name: "Gandhi Jayanti", type: "Gazetted" },
  { date: "2026-10-02", day: "Friday", name: "Lal Bahadur Shastri Jayanti", type: "Restricted" },
  { date: "2026-10-12", day: "Monday", name: "Dussehra (Vijaya Dashami)", type: "Gazetted" },
  { date: "2026-10-20", day: "Tuesday", name: "Maharishi Valmiki Jayanti", type: "Restricted" },
  { date: "2026-10-21", day: "Wednesday", name: "Karva Chauth", type: "Restricted" },
  { date: "2026-10-31", day: "Saturday", name: "Sardar Patel Jayanti / Ekta Diwas", type: "Restricted" },
  { date: "2026-11-01", day: "Sunday", name: "Karnataka Rajyotsava", type: "Restricted", circle: "Karnataka" },
  { date: "2026-11-05", day: "Thursday", name: "Diwali (Deepavali)", type: "Gazetted" },
  { date: "2026-11-06", day: "Friday", name: "Diwali (2nd Day) / Govardhan Puja", type: "Restricted" },
  { date: "2026-11-10", day: "Tuesday", name: "Bhai Dooj", type: "Restricted" },
  { date: "2026-11-12", day: "Thursday", name: "Guru Nanak Jayanti", type: "Restricted" },
  { date: "2026-11-24", day: "Tuesday", name: "Guru Tegh Bahadur Martyrdom Day", type: "Restricted" },
  { date: "2026-12-25", day: "Friday", name: "Christmas Day", type: "Gazetted" },

  // Important Postal Dates
  { date: "2026-01-01", day: "Thursday", name: "Q4 FY26 — New Quarter Begins", type: "Important Date", notes: "SB interest rates reviewed" },
  { date: "2026-04-01", day: "Wednesday", name: "Q1 FY27 — New Financial Year", type: "Important Date", notes: "SB Order for Q1 FY27 rates released" },
  { date: "2026-07-01", day: "Wednesday", name: "Q2 FY27 — New Quarter", type: "Important Date", notes: "SB interest rates reviewed" },
  { date: "2026-10-01", day: "Thursday", name: "Q3 FY27 — New Quarter", type: "Important Date", notes: "SB interest rates reviewed" },
  { date: "2026-10-09", day: "Friday", name: "World Post Day", type: "Important Date", notes: "India Post Foundation Day (1854)" },
  { date: "2026-10-09", day: "Friday", name: "National Postal Week Begins", type: "Important Date" },
  { date: "2027-01-01", day: "Friday", name: "Q4 FY27 — New Quarter", type: "Important Date", notes: "Small savings rates unchanged for 1 Jan – 31 Mar 2027 (MoF OM 31.12.2026)" },
];

export const calendarStats = {
  totalEntries: postalCalendar2026.length,
  gazetted: postalCalendar2026.filter((h) => h.type === "Gazetted").length,
  restricted: postalCalendar2026.filter((h) => h.type === "Restricted").length,
  postalHolidays: postalCalendar2026.filter((h) => h.type === "Postal Holiday").length,
  examDates: postalCalendar2026.filter((h) => h.type === "Exam Date").length,
  importantDates: postalCalendar2026.filter((h) => h.type === "Important Date").length,
};
