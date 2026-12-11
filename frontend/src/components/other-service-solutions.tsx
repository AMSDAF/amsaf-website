import Image from "next/image";
import Link from "next/link";
import { RelatedSolutionsMotion } from "@/components/related-solutions-motion";
import { servicesShowcaseContent } from "@/config/service-showcase";
import {
  servicesOverviewHref,
  type ServiceRoute,
} from "@/config/service-routes";
import "./other-service-solutions.css";

export function OtherServiceSolutions({
  currentRoute,
}: {
  currentRoute: ServiceRoute;
}) {
  const solutions = servicesShowcaseContent.services.filter(
    ({ href }) => href !== currentRoute,
  );
  return (
    <RelatedSolutionsMotion
      className="service-editorial-section service-solutions"
      aria-labelledby="other-services-title"
    >
      <div className="site-container">
        <h2 id="other-services-title" className="service-editorial-heading">
          Encontre a <span>solução ideal</span> para o seu negócio.
        </h2>
        <p className="service-editorial-description">
          Explore outras possibilidades de desenvolvimento de acordo com seus
          objetivos.
        </p>
        <ul className="service-solutions-list" role="list">
          {solutions.map((solution) => (
            <li key={solution.id}>
              <Link
                href={solution.href}
                className="service-solutions-row"
                aria-label={`${solution.name}: ${solution.headline}`}
              >
                <div className="service-solutions-image">
                  <Image
                    src={solution.preview.src}
                    alt={solution.preview.alt}
                    width={solution.preview.width}
                    height={solution.preview.height}
                    sizes="(min-width: 800px) 128px, (min-width: 500px) 16vw, 80px"
                  />
                </div>
                <div className="service-solutions-copy">
                  <h3>{solution.name}</h3>
                  <p>{solution.headline}</p>
                </div>
                <svg
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
        <div className="service-solutions-action">
          <Link
            href={servicesOverviewHref}
            className="service-solutions-allLink"
          >
            Conheça todas as soluções
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </Link>
        </div>
      </div>
    </RelatedSolutionsMotion>
  );
}
