import type { Language } from "./translations";

// Display names only. The API keeps returning (and storing) the English names and ids, so
// anything saved must keep using those. Names missing here are shown as the API sends them.

const REGIONS_AR: Record<string, string> = {
  "SA.14": "منطقة مكة المكرمة",
  "SA.11": "منطقة عسير",
  "SA.02": "منطقة الباحة",
  "SA.20": "منطقة الجوف",
  "SA.08": "منطقة القصيم",
  "SA.06": "المنطقة الشرقية",
  "SA.13": "منطقة حائل",
  "SA.17": "منطقة جازان",
  "SA.05": "منطقة المدينة المنورة",
  "SA.16": "منطقة نجران",
  "SA.15": "منطقة الحدود الشمالية",
  "SA.10": "منطقة الرياض",
  "SA.19": "منطقة تبوك",
};

// The major cities the API lists first (MAJOR_CITY_IDS in the backend's services/locations.js).
const CITIES_AR: Record<string, string> = {
  "108410": "الرياض",
  "105343": "جدة",
  "104515": "مكة المكرمة",
  "109223": "المدينة المنورة",
  "110336": "الدمام",
  "109323": "الخبر",
  "107797": "الظهران",
  "109571": "الهفوف",
  "109101": "المبرز",
  "109435": "الجبيل",
  "108927": "القطيف",
  "106297": "حفر الباطن",
  "107968": "الطائف",
  "101628": "تبوك",
  "107304": "بريدة",
  "110690": "أبها",
  "105072": "خميس مشيط",
  "106281": "حائل",
  "103630": "نجران",
  "105299": "جازان",
  "100425": "ينبع",
  "108512": "عرعر",
  "102527": "سكاكا",
  "109953": "الباحة",
  "109353": "الخرج",
  "103369": "بيشة",
  "108648": "القريات",
};

// Keyed by the admin-managed label, so renaming a genre in the admin panel is never overridden.
const GENRES: Record<string, Record<Language, string>> = {
  "Hip Hop": { en: "Hip-hop", ar: "هيب هوب" },
  Pop: { en: "Pop", ar: "بوب" },
  Classical: { en: "Classical", ar: "موسيقى كلاسيكية" },
  Khaleeji: { en: "Khaleeji", ar: "موسيقى خليجية" },
  "R&B": { en: "R&B", ar: "آر أند بي" },
  Sufi: { en: "Sufi", ar: "موسيقى صوفية" },
};

export const regionName = (region: { id: string; name: string }, language: Language) =>
  (language === "ar" && REGIONS_AR[region.id]) || region.name;

export const cityArabicName = (cityId: string) => CITIES_AR[cityId] || "";

export const cityName = (city: { id: string; name: string }, language: Language) =>
  (language === "ar" && cityArabicName(city.id)) || city.name;

export const genreName = (label: string, language: Language) => GENRES[label]?.[language] || label;
