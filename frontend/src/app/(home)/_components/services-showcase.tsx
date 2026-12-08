import Link from "next/link";
import { ServicePreview } from "./service-preview";
import { ServicesEntrance } from "./services-entrance";
import { servicesShowcaseContent as content } from "./services-showcase-content";
import "./services-showcase.css";

export function ServicesShowcase() {
  return (
    <section
      aria-labelledby="servicos-title"
      className="services-showcase bg-canvas"
      id="servicos"
    >
      <ServicesEntrance />
      <div className="site-container">
        <h2
          className="services-showcase-title font-display text-heading"
          id="servicos-title"
        >
          {content.title[0]}
          <br />
          <span className="text-accent">{content.title[1]}</span>
        </h2>
        <p className="services-showcase-introduction text-lede text-content-muted">
          {content.introduction}
        </p>
        <div className="services-showcase-stories">
          {content.services.map((service) => {
            const [headlineStart, headlineEnd] = service.headline.split(
              service.headlineAccent,
            );
            const [descriptionStart, descriptionEnd] =
              service.description.split(service.name);
            return (
              <article
                aria-labelledby={`service-${service.id}-title`}
                className="services-showcase-story"
                data-service={service.id}
                key={service.id}
              >
                <div className="services-showcase-copy">
                  <h3
                    className="services-showcase-headline font-display"
                    id={`service-${service.id}-title`}
                  >
                    {headlineStart}
                    <span className="text-accent">
                      {service.headlineAccent}
                    </span>
                    {headlineEnd}
                  </h3>
                  <p className="services-showcase-description text-body">
                    {descriptionStart}
                    <strong>{service.name}</strong>
                    {descriptionEnd}
                  </p>
                </div>
                <ServicePreview
                  demoUrl={service.demoUrl}
                  name={service.name}
                  preview={service.preview}
                />
                <Link
                  aria-label={`Conheça essa solução: ${service.name}`}
                  className="services-showcase-link text-button"
                  href={service.href}
                >
                  Conheça essa solução
                  <svg
                    aria-hidden="true"
                    fill="none"
                    focusable="false"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M4 12h16m-6-6 6 6-6 6" />
                  </svg>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
