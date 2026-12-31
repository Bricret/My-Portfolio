import en from "./assets/en.json";
import es from "./assets/es.json";

export type Texts = typeof en;
export type Lang = "en" | "es";

export const texts: Record<Lang, Texts> = { en, es };

export const paths: Record<Lang, string> = { en: "/", es: "/es" };

export const cvFiles: Record<Lang, string> = {
  en: "/cv/Brian-Rico-CV-EN.pdf",
  es: "/cv/Brian-Rico-CV-ES.pdf",
};
