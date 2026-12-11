import Image from "next/image";
import { projects } from "@/config/projects";
import { ProjectsCarousel } from "./projects-carousel";
import "./completed-projects.css";

export function CompletedProjects() {
  return (
    <section
      aria-labelledby="trabalhos-title"
      className="border-b border-border bg-canvas py-section"
      id="trabalhos"
    >
      <div className="site-container">
        <div className="text-center">
          <h2 className="font-display text-heading" id="trabalhos-title">
            Cada projeto, uma <span className="text-accent">identidade.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[56ch] text-lede text-content-muted">
            Conheça soluções desenvolvidas para negócios reais, respeitando suas
            particularidades, necessidades e objetivos.
          </p>
        </div>
        <ProjectsCarousel>
          {projects.map(
            ({ slug, title, showcase }) =>
              showcase && (
                <li className="completed-projects-item" key={slug}>
                  <article className="completed-projects-card">
                    <Image
                      alt={showcase.image.alt}
                      className="completed-projects-image"
                      height={showcase.image.height}
                      sizes="(min-width: 26rem) 384px, calc(100vw - 2rem)"
                      src={showcase.image.src}
                      width={showcase.image.width}
                    />
                    <div className="completed-projects-body">
                      <div className="flex items-center justify-between gap-4">
                        <p className="font-mono text-label text-content-muted">
                          {showcase.category}
                        </p>
                        <svg
                          aria-hidden="true"
                          className="completed-projects-arrow"
                          fill="none"
                          focusable="false"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          viewBox="0 0 24 24"
                        >
                          <path d="M7 17 17 7M7 7h10v10" />
                        </svg>
                      </div>
                      <h3 className="completed-projects-title font-display">
                        <a
                          className="completed-projects-link"
                          href={showcase.url}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          {title}
                          <span className="sr-only"> (abre em nova aba)</span>
                        </a>
                      </h3>
                      <p className="completed-projects-description text-content-muted">
                        {showcase.description}
                      </p>
                    </div>
                  </article>
                </li>
              ),
          )}
        </ProjectsCarousel>
      </div>
    </section>
  );
}
