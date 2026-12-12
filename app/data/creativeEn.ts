import type { CreativeWork } from "./creative";

type CreativeTranslation = {
  title: string;
  summary: string;
  description: string;
  highlights: string[];
};

export const creativeWorksEn: Record<string, CreativeTranslation> = {
  "family-gathering": {
    title: "Family Gathering Event",
    summary:
      "Served as PIC for the annual company family gathering — from concept, Key Visual, design materials, EO coordination, to event-day documentation.",
    description:
      "Served as PIC for the annual company family gathering with a broad scope: defining the event concept and theme, creating the Key Visual as the design reference for all materials, coordinating with the Event Organizer (EO) for field execution, and handling photo and video documentation on the event day. Attended by 200+ participants.",
    highlights: [
      "PIC — internal and external (EO) coordination from preparation to completion.",
      "Created Key Visual and design materials — banners, backdrops, invitations, and souvenirs.",
      "Contributed to event concept, theme, and rundown.",
      "Briefed and reviewed EO execution on-site.",
      "Photo and video documentation throughout the event.",
      "200+ participants attended; event ran smoothly.",
    ],
  },
  teambuilding: {
    title: "Teambuilding Program",
    summary:
      "Served as PIC for the company teambuilding program — activity concept, design materials, EO coordination, and photo/video documentation.",
    description:
      "Served as PIC for the company teambuilding program, covering activity concept planning, visual design materials, EO coordination for field execution, and photo/video documentation for management reporting.",
    highlights: [
      "PIC for teambuilding program — internal and EO coordination.",
      "Visual material design — Key Visual, banners, and event props.",
      "Co-designed agenda and team activity content.",
      "Coordinated and briefed EO for on-site execution.",
      "Photo and video documentation of all activities.",
      "Highlight video produced for management reporting.",
    ],
  },
  "poster-design": {
    title: "Posters & Graphic Design",
    summary:
      "Handled routine company graphic design needs — national holiday posters, desk calendars, profile picture covers, and internal event banners.",
    description:
      "Handled ongoing company graphic design needs, including posters for all national holidays, annual desk calendar layouts, official company profile picture covers, and banners for internal events such as iftar gatherings and anniversaries. Used Canva for fast turnarounds and Photoshop/Affinity for detailed work.",
    highlights: [
      "National holiday posters — routine designs throughout the year for all public holidays.",
      "Annual desk calendar — layout and design for internal distribution.",
      "Profile picture covers — designed for official company accounts.",
      "Internal event banners — iftar gatherings, anniversaries, and company events.",
      "Tools: Canva for rapid turnaround, Photoshop & Affinity for detailed output.",
    ],
  },
  "event-documentation": {
    title: "Event Documentation & Product Photography",
    summary:
      "Photo and video documentation for various company events — from executive meetings and guest visits to daily operational moments.",
    description:
      "Handled visual documentation for various company activities, including important guest visits, internal events, product photography for customer presentations, and production process documentation. Photos are edited and ready for reports, presentations, and company archives.",
    highlights: [
      "Documentation of guest visits and company delegations.",
      "Product photography for customer presentations.",
      "Production process and operational activity documentation.",
      "Editing and color grading for consistent visual quality.",
      "Organized photo archive for easy retrieval.",
    ],
  },
};

export function getLocalizedCreativeWork(work: CreativeWork, locale: "id" | "en"): CreativeWork {
  if (locale === "id") return work;
  const en = creativeWorksEn[work.slug];
  if (!en) return work;
  return {
    ...work,
    title: en.title,
    summary: en.summary,
    description: en.description,
    highlights: en.highlights,
  };
}
