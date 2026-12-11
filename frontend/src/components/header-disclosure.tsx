"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LinkContent } from "@/types/content";

export type HeaderAction = LinkContent & {
  // Replaces `href` on the listed paths; the header outlives page navigation.
  hrefByPath?: Readonly<Record<string, string>>;
};

const menuButton =
  "grid size-11 shrink-0 cursor-pointer place-items-center rounded-control";
const panelHidden = { transform: "translateY(-24px)", opacity: 0 };
const panelShown = { transform: "translateY(0)", opacity: 1 };
const panelEnter = {
  duration: 550,
  easing: "cubic-bezier(0.25, 0.6, 0.35, 1)",
};
const panelExit = { duration: 450, easing: "ease-in-out" };

function NavigationLinks({ links }: { links: readonly LinkContent[] }) {
  return (
    <nav aria-label="Navegação principal">
      <ul className="text-nav text-content lg:flex lg:justify-center lg:gap-5 lg:text-content-muted">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              className="flex min-h-12 min-w-11 items-center rounded-control px-3 underline-offset-4 hover:text-content hover:underline active:text-content lg:min-h-11 lg:whitespace-nowrap lg:px-0"
              href={href}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function NavigationContact({ href, label }: LinkContent) {
  return (
    <Link
      className="action-target min-h-12 w-full justify-center gap-2 bg-[color-mix(in_srgb,var(--color-accent)_92%,black)] px-[18px] text-white hover:bg-[color-mix(in_srgb,var(--color-accent)_94%,black)] active:bg-[color-mix(in_srgb,var(--color-accent)_84%,black)] lg:min-h-11 lg:w-auto lg:justify-self-end lg:px-4"
      href={href}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        className="size-4 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.5-4A8.5 8.5 0 1 1 21 11.5Z" />
      </svg>
      {label}
    </Link>
  );
}

export function HeaderDisclosure({
  children,
  links,
  action,
}: {
  children: ReactNode;
  links: readonly LinkContent[];
  action?: HeaderAction;
}) {
  const pathname = usePathname();
  const contact = action && {
    href: action.hrefByPath?.[pathname] ?? action.href,
    label: action.label,
  };
  const menuId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const panelAnimation = useRef<Animation | null>(null);
  const [expanded, setExpanded] = useState(false);

  function closeMenu() {
    const { scrollX, scrollY } = window;
    dialog.current?.close();
    panelAnimation.current?.cancel();
    panelAnimation.current = null;
    if (window.scrollX !== scrollX || window.scrollY !== scrollY) {
      window.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" });
    }
  }

  function dismissMenu() {
    const menu = dialog.current;
    const menuPanel = panel.current;
    if (!menu?.open || menu.hasAttribute("data-closing")) return;

    if (
      !menuPanel ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      closeMenu();
      return;
    }

    // Preserve both values if dismissal interrupts the entrance.
    const { transform, opacity } = getComputedStyle(menuPanel);
    panelAnimation.current?.cancel();
    menu.setAttribute("data-closing", "");
    const exit = menuPanel.animate([{ transform, opacity }, panelHidden], {
      ...panelExit,
      fill: "forwards",
    });
    panelAnimation.current = exit;
    exit.onfinish = () => {
      if (panelAnimation.current === exit) closeMenu();
    };
  }

  useEffect(() => {
    const desktop = window.matchMedia("(width >= 64rem)");
    function closeOnDesktop() {
      if (desktop.matches) closeMenu();
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      panelAnimation.current?.cancel();
      document.documentElement.style.removeProperty("--menu-scrollbar-width");
    };
  }, []);

  return (
    <div className="site-container grid min-h-[calc(4rem-1px)] grid-cols-[1fr_auto] items-center lg:min-h-[calc(4.5rem-1px)] lg:max-w-none lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-4">
      <div className={expanded ? "opacity-0" : undefined}>{children}</div>
      <button
        type="button"
        aria-label="Menu"
        aria-expanded={expanded}
        aria-controls={menuId}
        aria-haspopup="dialog"
        className={`${menuButton} aria-expanded:opacity-0 lg:hidden`}
        onClick={(event) => {
          const menu = dialog.current;
          if (!menu || menu.open) return;
          const scrollbarWidth =
            window.innerWidth - document.documentElement.clientWidth;
          document.documentElement.style.setProperty(
            "--menu-scrollbar-width",
            `${scrollbarWidth}px`,
          );
          event.currentTarget.focus({ preventScroll: true });
          menu.removeAttribute("data-closing");
          menu.showModal();
          setExpanded(true);
          closeButton.current?.focus({ preventScroll: true });
          if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            panelAnimation.current =
              panel.current?.animate([panelHidden, panelShown], {
                ...panelEnter,
                fill: "backwards",
              }) ?? null;
          }
        }}
      >
        <svg
          aria-hidden="true"
          focusable="false"
          className="size-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <div className="hidden lg:contents">
        <NavigationLinks links={links} />
        {contact && <NavigationContact {...contact} />}
      </div>
      <dialog
        ref={dialog}
        id={menuId}
        aria-label="Menu de navegação"
        className="site-menu"
        onCancel={(event) => {
          event.preventDefault();
          dismissMenu();
        }}
        onClose={() => {
          if (dialog.current?.open) return;
          setExpanded(false);
          document.documentElement.style.removeProperty(
            "--menu-scrollbar-width",
          );
        }}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) {
            if (dialog.current?.hasAttribute("data-closing")) {
              event.preventDefault();
            } else {
              closeMenu();
            }
          }
        }}
      >
        <div className="site-container flex h-16 shrink-0 items-center justify-between pb-px">
          {children}
          <button
            ref={closeButton}
            type="button"
            aria-label="Fechar menu"
            className={menuButton}
            onClick={dismissMenu}
          >
            <svg
              aria-hidden="true"
              focusable="false"
              className="size-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div className="flex min-h-0 flex-col overflow-clip">
          <div className="site-menu-panel" ref={panel}>
            <div className="site-container grid gap-4 py-4">
              <NavigationLinks links={links} />
              {contact && <NavigationContact {...contact} />}
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
