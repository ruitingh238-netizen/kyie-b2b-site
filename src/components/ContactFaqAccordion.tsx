"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const B2B_FAQS = [
  {
    id: "moq",
    question: "What is your standard MOQ?",
    answer:
      "Standard MOQ is 500 pcs per model. Mixed-model container trial orders are negotiable for new partners.",
  },
  {
    id: "sample",
    question: "What is your sample policy?",
    answer:
      "Samples are typically ready within 7–10 days. Sample costs can be credited back against your first bulk order.",
  },
  {
    id: "lead-time",
    question: "What is your production lead time?",
    answer:
      "Standard lead time is 60–90 days after deposit and artwork confirmation. Early booking is recommended during peak seasons.",
  },
  {
    id: "payment",
    question: "What are your payment terms?",
    answer:
      "Standard terms are 30% T/T deposit in advance, and 70% balance against copy of B/L.",
  },
  {
    id: "certifications",
    question: "Which compliance certifications do you provide?",
    answer:
      "We have full export experience with GS, CE, EMC, LVD, RoHS, and REACH standards for European and global markets.",
  },
  {
    id: "spare-parts",
    question: "Do you provide spare parts and warranty support?",
    answer:
      "Yes, we can supply 1%–2% free easily-worn spare parts (such as carbon brushes and switches) with bulk shipments to support your after-sales service.",
  },
] as const;

export function ContactFaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(B2B_FAQS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-labelledby="b2b-faq-heading"
      className="border-t border-slate-200 bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-kyie-red">
            <HelpCircle className="h-3.5 w-3.5" />
            B2B Procurement FAQ
          </span>
          <h2
            id="b2b-faq-heading"
            className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl"
          >
            Frequently Asked Questions for Wholesale &amp; OEM Buyers
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Clear answers on MOQ, sample turnaround, production lead time,
            payment terms, EU compliance, and after-sales spare parts.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {B2B_FAQS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-lg border transition-colors ${
                  isOpen
                    ? "border-kyie-blue bg-kyie-blue-tint/40 shadow-sm"
                    : "border-slate-200 bg-white hover:border-kyie-blue/40"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-kyie-blue"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-6 min-w-[28px] items-center justify-center rounded font-mono text-xs font-extrabold ${
                          isOpen
                            ? "bg-kyie-red text-white"
                            : "bg-kyie-blue-tint text-kyie-blue"
                        }`}
                      >
                        Q{idx + 1}
                      </span>
                      <span className="text-sm font-extrabold text-slate-900 sm:text-base">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-kyie-blue transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="border-t border-slate-200/80 bg-white px-5 py-4 pl-[60px] text-sm leading-relaxed text-slate-700"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
