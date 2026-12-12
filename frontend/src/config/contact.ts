import type { LinkContent } from "@/types/content";

export const commercialContact = {
  href: "https://wa.me/5581999370547",
  label: "Falar pelo WhatsApp",
} as const satisfies LinkContent;

export const socialProfiles = {
  linkedin: {
    href: "https://www.linkedin.com/in/antonio-m-29aa4a3b0",
    label: "LinkedIn",
    external: true,
  },
  instagram: {
    href: "https://www.instagram.com/aantoniomarcos__",
    label: "Instagram",
    external: true,
  },
} as const satisfies Record<string, LinkContent>;

const serviceRequests = {
  contact: "conversar sobre o desenvolvimento de",
  proposal: "solicitar uma proposta para o desenvolvimento de",
} as const;

// Opens the conversation with an editable, prefilled message. `project` carries
// its article, as in "um Portfólio".
export function serviceContact(
  project: string,
  intent: keyof typeof serviceRequests = "contact",
): LinkContent {
  const message = `Olá! Conheci a AMSAF pelo site e gostaria de ${serviceRequests[intent]} ${project}.`;

  return {
    ...commercialContact,
    href: `${commercialContact.href}?text=${encodeURIComponent(message)}`,
  };
}
