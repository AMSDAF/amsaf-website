"use client";

import { useId, useState } from "react";
import type { ServiceEditorialContent } from "@/config/service-editorial";

export function ServiceFaq({
  questions,
}: Pick<ServiceEditorialContent, "questions">) {
  const id = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="service-editorial-faqList">
      <span className="service-editorial-faqTopRule" aria-hidden="true" />
      {questions.map((question, index) => {
        const expanded = openIndex === index;
        const buttonId = `${id}-question-${index}`;
        const panelId = `${id}-answer-${index}`;
        return (
          <div className="service-editorial-faqItem" key={question.title}>
            <h3 className="service-editorial-faqQuestion">
              <button
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpenIndex(expanded ? null : index)}
              >
                <span>{question.title}</span>
                <svg
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                >
                  <path d="M5 12h14" />
                  <path
                    className="service-editorial-faqIconVertical"
                    d="M12 5v14"
                  />
                </svg>
              </button>
            </h3>
            <div
              id={panelId}
              className="service-editorial-faqPanel"
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!expanded}
              inert={!expanded}
              data-expanded={expanded}
            >
              <div className="service-editorial-faqPanelInner">
                {question.description.split("\n\n").map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
