import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionLink } from "@/components/action-link";
import { JsonLd } from "@/components/json-ld";
import { commercialContact } from "@/config/contact";
import {
  findProjectBySlug,
  projectDetailPath,
  projects,
} from "@/config/projects";
import { buildPageMetadata } from "@/lib/site-metadata";
import { buildProjectStructuredData } from "@/lib/structured-data";
import { ProjectMotion } from "./project-motion";
import "./project-page.css";

type ProjectPageProps = PageProps<"/projetos/[slug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: ProjectPageProps["params"]) {
  const { slug } = await params;
  const project = findProjectBySlug(slug);

  if (!project) notFound();

  return project;
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug, title, category, description } = await getProject(params);
  return buildPageMetadata({
    path: projectDetailPath(slug),
    title: `${title} | Projetos AMSAF`,
    description,
    sharingImage: {
      src: `/sharing/projetos/${slug}.jpg`,
      alt: `${title}: projeto de ${category} desenvolvido pela AMSAF.`,
    },
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params);
  const {
    title,
    category,
    description,
    url,
    image,
    need,
    solution,
    features,
    gallery,
  } = project;

  return (
    <div data-project-page="">
      <JsonLd data={buildProjectStructuredData(project)} />
      <ProjectMotion />
      <section aria-labelledby="projeto-title">
        <div className="site-container project-presentation">
          <div className="project-intro">
            <p className="inline-block rounded-tag border border-rule bg-surface px-3 py-1.5 font-mono text-label text-accent-text">
              {category}
            </p>
            <h1 className="project-title font-display" id="projeto-title">
              {title}
            </h1>
            <p className="mt-5 max-w-[46ch] text-lede text-content-muted">
              {description}
            </p>
            <div className="mt-7">
              <ActionLink
                external
                href={url}
                label="Visitar site"
                variant="accent-primary"
              />
            </div>
          </div>
          <Image
            alt={image.alt}
            className="project-screen"
            height={image.height}
            preload
            sizes="(min-width: 80rem) 824px, (min-width: 64rem) 64vw, calc(100vw - 2rem)"
            src={image.src}
            width={image.width}
          />
        </div>
      </section>

      <section
        aria-labelledby="sobre-o-projeto-title"
        className="border-y border-border bg-surface"
        id="sobre-o-projeto"
      >
        <div className="site-container project-about">
          <div className="project-story">
            <h2
              className="font-display text-heading"
              id="sobre-o-projeto-title"
            >
              Sobre o <span className="text-accent">projeto.</span>
            </h2>
            <div className="project-story-copy">
              <div>
                <h3 className="project-subtitle font-display">A necessidade</h3>
                <p className="mt-2 text-content-muted">{need}</p>
              </div>
              <div>
                <h3 className="project-subtitle font-display">A solução</h3>
                <p className="mt-2 text-content-muted">{solution}</p>
              </div>
            </div>
          </div>

          <div className="project-gallery">
            <Image
              alt={gallery.desktop.alt}
              className="project-screen"
              height={gallery.desktop.height}
              sizes="(min-width: 80rem) 760px, (min-width: 40rem) 60vw, calc(100vw - 2rem)"
              src={gallery.desktop.src}
              width={gallery.desktop.width}
            />
            {gallery.mobile.map(({ src, alt, width, height }) => (
              <Image
                alt={alt}
                className="project-screen"
                height={height}
                key={src}
                sizes="(min-width: 80rem) 220px, (min-width: 40rem) 18vw, 46vw"
                src={src}
                width={width}
              />
            ))}
          </div>

          <ul className="project-features" role="list">
            {features.map((feature) => (
              <li className="border-t border-rule pt-4" key={feature.title}>
                <h3 className="project-subtitle font-display">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-body-sm text-content-muted">
                  {feature.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="proximo-projeto-title">
        <div className="site-container project-closing">
          <h2 className="font-display text-title" id="proximo-projeto-title">
            Vamos construir o seu próximo projeto?
          </h2>
          <div className="project-closing-actions">
            <ActionLink {...commercialContact} variant="contact" />
            <Link
              className="action-target gap-2 text-content-muted underline-offset-4 hover:text-content hover:underline active:text-content"
              href="/#trabalhos"
            >
              <svg
                aria-hidden="true"
                className="size-4 shrink-0"
                fill="none"
                focusable="false"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M19 12H5m7 7-7-7 7-7" />
              </svg>
              Voltar aos projetos
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
