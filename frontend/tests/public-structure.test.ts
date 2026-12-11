import { describe, expect, it } from "vitest";
import { commercialContact } from "@/config/contact";
import {
  findProjectBySlug,
  projectDetailPath,
  projects,
} from "@/config/projects";
import { services } from "@/config/services";

describe("Commercial service catalog", () => {
  it("keeps the four approved service paths in order, separate from /portfolio", () => {
    expect(services.map(({ route }) => route)).toEqual([
      "/servicos/landing-pages",
      "/servicos/portfolios",
      "/servicos/sites-institucionais",
      "/servicos/sites-comerciais",
    ]);
  });

  it("prefills the WhatsApp message for each service and intent", () => {
    expect(commercialContact.href).toBe("https://wa.me/5581999370547");

    const projects = [
      "uma Landing Page",
      "um Portfólio",
      "um Site Institucional",
      "um Site Comercial",
    ];
    services.forEach(({ contact, proposalContact }, index) => {
      for (const [{ href, label }, request] of [
        [contact, "conversar sobre o"],
        [proposalContact, "solicitar uma proposta para o"],
      ] as const) {
        const url = new URL(href);
        expect(label).toBe(commercialContact.label);
        expect(url.origin + url.pathname).toBe(commercialContact.href);
        expect(url.searchParams.get("text")).toBe(
          `Olá! Conheci a AMSAF pelo site e gostaria de ${request} desenvolvimento de ${projects[index]}.`,
        );
      }
    });
  });
});

describe("Portfolio project catalog", () => {
  it("uses unique project slugs", () => {
    expect(new Set(projects.map(({ slug }) => slug)).size).toBe(
      projects.length,
    );
  });

  it("resolves each known slug and builds its detail link", () => {
    expect(findProjectBySlug("emilly-araujo-fotografia")?.title).toBe(
      "Emilly Araújo Fotografia",
    );

    for (const project of projects) {
      expect(findProjectBySlug(project.slug)).toBe(project);
      expect(projectDetailPath(project.slug)).toBe(
        `/portfolio/projetos/${project.slug}`,
      );
    }
  });

  it("returns undefined for an unknown slug", () => {
    expect(findProjectBySlug("projeto-desconhecido")).toBeUndefined();
  });
});
