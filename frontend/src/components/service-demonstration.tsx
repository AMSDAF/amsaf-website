"use client";

import Image, { getImageProps } from "next/image";
import { useEffect, useId, useReducer, type CSSProperties } from "react";
import type {
  ServiceDemonstrationContent,
  ServiceDemoPreview,
} from "@/config/service-editorial";

interface PreviewState {
  selectedId: string;
  displayedId: string;
  underlayId: string | null;
  loaded: ReadonlySet<string>;
  failed: ReadonlySet<string>;
}

type PreviewAction =
  | { type: "select" | "loaded" | "finished"; id: string; instant: boolean }
  | { type: "failed"; id: string }
  | { type: "settle" };

function revealSelection(state: PreviewState, instant: boolean): PreviewState {
  if (
    !state.loaded.has(state.selectedId) ||
    (!instant && state.underlayId !== null) ||
    state.selectedId === state.displayedId
  )
    return state;

  return {
    ...state,
    underlayId: instant ? null : state.displayedId,
    displayedId: state.selectedId,
  };
}

function previewReducer(
  state: PreviewState,
  action: PreviewAction,
): PreviewState {
  switch (action.type) {
    case "select":
      return revealSelection(
        { ...state, selectedId: action.id },
        action.instant,
      );
    case "loaded":
      return revealSelection(
        { ...state, loaded: new Set([...state.loaded, action.id]) },
        action.instant,
      );
    case "failed":
      return { ...state, failed: new Set([...state.failed, action.id]) };
    case "finished":
      if (action.id !== state.displayedId || state.underlayId === null)
        return state;
      // Finish the current dissolve before showing the latest ready selection.
      // Intermediate rapid selections never interrupt a partially blended frame.
      return revealSelection({ ...state, underlayId: null }, action.instant);
    case "settle":
      return revealSelection({ ...state, underlayId: null }, true);
  }
}

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Art direction: phones load only the portrait capture, other widths only `src`.
// Keep the media query in sync with the mobile demonstration layout in the CSS.
function MobilePreviewSource({ preview }: { preview: ServiceDemoPreview }) {
  const {
    props: { srcSet, sizes },
  } = getImageProps({
    src: preview.mobileSrc,
    alt: preview.alt,
    width: 1080,
    height: 1440,
    sizes: "(width >= 28rem) 26rem, 100vw",
  });
  return <source media="(width < 48rem)" srcSet={srcSet} sizes={sizes} />;
}

function ExternalLinkIcon() {
  return (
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
      <path d="M15 3h6v6M21 3 10 14M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5" />
    </svg>
  );
}

export function ServiceDemonstration({
  options,
  url,
  note,
}: Pick<ServiceDemonstrationContent, "options" | "url"> & { note: string }) {
  const id = useId();
  const [state, dispatch] = useReducer(previewReducer, {
    selectedId: options[0].id,
    displayedId: options[0].id,
    underlayId: null,
    loaded: new Set<string>(),
    failed: new Set<string>(),
  });
  const { selectedId, displayedId, underlayId, failed } = state;
  const selected =
    options.find((option) => option.id === selectedId) ?? options[0];
  const displayed =
    options.find((option) => option.id === displayedId) ?? options[0];
  const unavailable = failed.has(selectedId);
  const demoUrl = url && /^https?:\/\//i.test(url) ? url : undefined;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const settle = () => {
      if (preference.matches) dispatch({ type: "settle" });
    };
    preference.addEventListener("change", settle);
    return () => preference.removeEventListener("change", settle);
  }, []);

  return (
    <div className="service-editorial-demoGrid">
      <fieldset className="service-editorial-demoFeatures">
        <legend className="sr-only">Escolha o conteúdo da prévia</legend>
        {options.map((option, index) => (
          <label key={option.id} className="service-editorial-demoOption">
            <input
              type="radio"
              className="sr-only"
              name={`${id}-preview`}
              value={option.id}
              checked={selectedId === option.id}
              onChange={() =>
                dispatch({
                  type: "select",
                  id: option.id,
                  instant: reducedMotion(),
                })
              }
            />
            <span className="service-editorial-demoNumber" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="service-editorial-demoOptionCopy">
              <span className="service-editorial-demoOptionTitle">
                {option.title}
              </span>
              <span className="service-editorial-demoOptionDescription">
                {option.description}
              </span>
            </span>
          </label>
        ))}
      </fieldset>

      <p className="service-editorial-demoCaption">{selected.description}</p>

      <div className="service-editorial-demoStage">
        <figure
          className="service-editorial-preview"
          aria-label={`Prévia: ${displayed.title}`}
          aria-busy={selectedId !== displayedId && !unavailable}
        >
          <div className="service-editorial-previewBar" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div
            className="service-editorial-previewImages"
            style={
              {
                "--preview-ratio": `${options[0].preview.width} / ${options[0].preview.height}`,
              } as CSSProperties
            }
          >
            {options.map((option) => (
              <picture key={option.id}>
                <MobilePreviewSource preview={option.preview} />
                <Image
                  src={option.preview.src}
                  alt={option.id === displayedId ? option.preview.alt : ""}
                  aria-hidden={option.id !== displayedId}
                  fill
                  sizes="(min-width: 1024px) 65vw, 100vw"
                  className="service-editorial-previewImage"
                  data-active={option.id === displayedId}
                  data-underlay={option.id === underlayId}
                  data-entering={
                    option.id === displayedId && underlayId !== null
                  }
                  onLoad={() =>
                    dispatch({
                      type: "loaded",
                      id: option.id,
                      instant: reducedMotion(),
                    })
                  }
                  onError={() => dispatch({ type: "failed", id: option.id })}
                  onAnimationEnd={(event) => {
                    if (event.animationName === "service-demo-preview-in")
                      dispatch({
                        type: "finished",
                        id: option.id,
                        instant: reducedMotion(),
                      });
                  }}
                />
              </picture>
            ))}
            {unavailable && (
              <p className="service-editorial-previewError">
                Prévia indisponível. Selecione outra opção.
              </p>
            )}
          </div>
          <div className="service-editorial-demoFooter">
            <span className="service-editorial-demoProject">
              Projeto demonstrativo
            </span>
            {demoUrl ? (
              <a
                className="service-editorial-demoCta action-target"
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Explorar demonstração (abre em nova aba)"
              >
                Explorar demonstração <ExternalLinkIcon />
              </a>
            ) : (
              <>
                <button
                  className="service-editorial-demoCta action-target"
                  type="button"
                  disabled
                  aria-describedby={`${id}-availability`}
                >
                  Explorar demonstração <ExternalLinkIcon />
                </button>
                <p id={`${id}-availability`} className="sr-only">
                  Demonstração em preparação.
                </p>
              </>
            )}
          </div>
        </figure>
      </div>

      <p className="service-editorial-demoNote">{note}</p>

      <p
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {unavailable
          ? "Prévia indisponível. Selecione outra opção."
          : selectedId !== displayedId
            ? `Atualizando prévia de ${selected.title}.`
            : `Prévia selecionada: ${displayed.title}.`}
      </p>
    </div>
  );
}
