import Image from "next/image";
import type { ServiceShowcaseContent } from "./services-showcase-content";

export function ServicePreview({
  preview,
  demoUrl,
  name,
}: Pick<ServiceShowcaseContent, "preview" | "demoUrl" | "name">) {
  const image = (
    <Image
      alt={preview.alt}
      className="services-showcase-image"
      height={preview.height}
      sizes="(min-width: 80rem) 640px, (min-width: 72rem) 52vw, (min-width: 40rem) calc(100vw - 3rem), calc(100vw - 2rem)"
      src={preview.src}
      width={preview.width}
    />
  );

  return (
    <figure className="services-showcase-preview">
      {demoUrl ? (
        <a
          aria-label={`Explorar demonstração de ${name} (abre em nova aba)`}
          className="services-showcase-demo"
          href={demoUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          {image}
          <span aria-hidden="true" className="services-showcase-demo-overlay">
            Explorar demonstração
            <svg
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
          </span>
        </a>
      ) : (
        image
      )}
    </figure>
  );
}
