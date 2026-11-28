import { profile as en } from "../content/profile";
import { profile as id } from "../content/profile.id";
import { getFirstParagraph } from "../lib/writing";

export const locales = ["en", "id"] as const;
export type Locale = typeof locales[number];
export const localeCookie = "sintafolio-locale";
export function parseLocale(value?: string): Locale { return value === "id" ? "id" : "en"; }

export const translations = {
  en: {
    profile: en,
    contact: { intro: "Find me on", or: "or" },
    connect: { title: "Let’s connect", description: "Always happy to exchange ideas and meet new people.", action: "Say hello" },
    sections: { about: "About", education: "Education", experience: "Experience", organization: "Organization", skills: "Skills" },
    clinicalTraining: "Clinical training",
    identityCard: "Identity card of",
    language: "Language",
    languages: { en: "English", id: "Bahasa Indonesia" },
    theme: { light: "Switch to light mode", dark: "Switch to dark mode", toggle: "Switch color theme" },
    metadata: { title: `${en.name} | Dentist`, description: `${getFirstParagraph(en.about)} With previous experience as a Dental Assistant.` }
  },
  id: {
    profile: id,
    contact: { intro: "Temukan saya di", or: "atau" },
    connect: { title: "Mari terhubung", description: "Senang bisa bertukar cerita dan mengenal orang baru.", action: "Sapa saya" },
    sections: { about: "Tentang", education: "Pendidikan", experience: "Pengalaman", organization: "Organisasi", skills: "Keahlian" },
    clinicalTraining: "Pendidikan klinis",
    identityCard: "Kartu identitas",
    language: "Bahasa",
    languages: { en: "English", id: "Bahasa Indonesia" },
    theme: { light: "Beralih ke mode terang", dark: "Beralih ke mode gelap", toggle: "Ganti tema warna" },
    metadata: { title: `${id.name} | Dokter Gigi`, description: `${getFirstParagraph(id.about)} Berpengalaman sebagai asisten dokter gigi.` }
  }
};
