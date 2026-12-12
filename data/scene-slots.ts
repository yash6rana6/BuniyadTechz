import importedScenes from "./imported-scenes.json";
import { scenes, type SceneKey } from "./visuals";

export const sceneSlots = {
  "home-hero": { fallback: "hero", side: "left", focal: "right center", alt: "Modern software design studio" },
  "home-studio": { fallback: "webLayout", side: "right", focal: "left center", alt: "Website design work in a software studio" },
  "home-connected": { fallback: "workflow", side: "left", focal: "right center", alt: "Connected software workflow on a studio wall" },
  "about-studio": { fallback: "cityStudio", side: "left", focal: "right center", alt: "Web and software design work at a shared studio desk" },
  "services-devices": { fallback: "webLayout", side: "right", focal: "left center", alt: "Responsive websites shown across different devices" },
  "work-products": { fallback: "operations", side: "left", focal: "right center", alt: "Education and operations products in development" },
  "clients-review": { fallback: "meeting", side: "right", focal: "left center", alt: "Studio meeting space prepared for a project review" },
  "contact-message": { fallback: "meeting", side: "left", focal: "right center", alt: "A space ready for a first project conversation" },
  "journal-reading": { fallback: "archive", side: "right", focal: "left center", alt: "Editorial notes and product ideas at a desk" },
  "stats-overview": { fallback: "operations", side: "left", focal: "right center", alt: "Clear product reporting and operational measures" },
  "colophon-design-system": { fallback: "webLayout", side: "right", focal: "left center", alt: "Website design studies and colour choices" },
  "privacy-secure": { fallback: "archive", side: "left", focal: "right center", alt: "Careful digital information practices" },
  "terms-agreement": { fallback: "archive", side: "right", focal: "left center", alt: "A clear written project agreement" },
  "service-web": { fallback: "webLayout", side: "right", focal: "left center", alt: "Responsive website layouts in progress" },
  "service-ai": { fallback: "workflow", side: "left", focal: "right center", alt: "AI assisted workflow planning" },
  "service-software": { fallback: "cityStudio", side: "right", focal: "left center", alt: "Custom software being designed" },
  "service-landing": { fallback: "webLayout", side: "left", focal: "right center", alt: "A focused landing page layout" },
  "service-admin": { fallback: "operations", side: "right", focal: "left center", alt: "Admin dashboard with table and reports" },
  "service-fullstack": { fallback: "cityStudio", side: "left", focal: "right center", alt: "Connected frontend and backend product work" },
  "product-pariksha": { fallback: "examProduct", side: "right", focal: "left center", alt: "Exam practice interface and study materials" },
  "product-school": { fallback: "operations", side: "left", focal: "right center", alt: "School operations dashboard concept" },
  "article-school-website": { fallback: "webLayout", side: "right", focal: "left center", alt: "School website layout studies" },
  "article-school-erp": { fallback: "operations", side: "left", focal: "right center", alt: "School administration dashboard" },
  "article-portfolio": { fallback: "cityStudio", side: "right", focal: "left center", alt: "Portfolio website design work" },
  "journal-topics": { fallback: "archive", side: "left", focal: "right center", alt: "Organised journal topics and notes" },
  "author-desk": { fallback: "archive", side: "right", focal: "left center", alt: "Writing desk with product notes" },
  "error-missing": { fallback: "webLayout", side: "left", focal: "right center", alt: "A page finding its route home" },
  "error-repair": { fallback: "webLayout", side: "right", focal: "left center", alt: "A software layout being repaired" },
  "footer-start": { fallback: "meeting", side: "left", focal: "right center", alt: "A new project beginning at the studio" },
  "card-web": { fallback: "studio", side: "left", focal: "center", alt: "Layered paper website layouts and design tools" },
  "card-ai": { fallback: "workflow", side: "left", focal: "center", alt: "Connected task cards and an organized workflow" },
  "card-software": { fallback: "archive", side: "left", focal: "center", alt: "A modular system plan made from paper blocks" },
  "card-landing": { fallback: "studio", side: "left", focal: "center", alt: "A focused page composition on a printed sheet" },
  "card-admin": { fallback: "operations", side: "left", focal: "center", alt: "A paper dashboard of reports and records" },
  "card-fullstack": { fallback: "workflow", side: "left", focal: "center", alt: "Connected layers of a digital product drawn as a physical model" },
} as const satisfies Record<string, { fallback: SceneKey; side: "left" | "right"; focal: string; alt: string }>;

export type SceneSlot = keyof typeof sceneSlots;
export type SceneName = SceneKey | SceneSlot;

const imported = importedScenes as Record<string, { day: string; night: string }>;

export function sceneIsReady(name: SceneName): boolean {
  return name in sceneSlots && Boolean(imported[name]);
}

export function resolveScene(name: SceneName) {
  if (name in sceneSlots) {
    const slot = sceneSlots[name as SceneSlot];
    const source = imported[name] ?? scenes[slot.fallback];
    return { ...source, alt: imported[name] ? slot.alt : scenes[slot.fallback].alt, focal: slot.focal, textSide: slot.side, ready: Boolean(imported[name]) };
  }
  return { ...scenes[name as SceneKey], focal: "center", textSide: "left" as const, ready: true };
}
