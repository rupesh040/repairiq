"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import contentData from "@/data/content.json";
import { ContentData, ServicesVariant } from "@/data/type";

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

export default function Services() {
  const typedContent = contentData as unknown as ContentData;
  const services: ServicesVariant =
    typedContent.NexOilGas?.sections.Services?.variants.NexOilGasServices1 ??
    typedContent.RepairIQ?.sections.Services?.variants.RepairIQServices1 ?? {
      badge: "",
      headingPart1: "",
      headingHighlight: "",
      headingPart2: "",
      subtitle: "",
      defaultOpenId: "",
      items: [],
    };

  const [openId, setOpenId] = useState<string>(services.defaultOpenId);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  const reveal = (delay: number) => ({
    style: { transitionDelay: isVisible ? `${delay}ms` : "0ms" },
    className: `transition-[opacity,transform] duration-700 ${EASE} motion-reduce:transition-none ${
      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
    }`,
  });

  return (
    <section
      id="services"
      ref={sectionRef}
      className="bg-[#f7f8fa] text-[#181a1f] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto py-18 px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div
            style={reveal(0).style}
            className={`inline-flex items-center justify-center gap-3 mb-3 ${
              reveal(0).className
            }`}
          >
            <span
              className={`h-[2px] bg-[#da2838] rounded-full inline-block transition-[width] duration-1000 ${EASE} motion-reduce:transition-none ${
                isVisible ? "w-7" : "w-0"
              }`}
              style={{ transitionDelay: isVisible ? "250ms" : "0ms" }}
            />
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#212529]">
              {services.badge}
            </span>
          </div>

          <h2
            style={reveal(90).style}
            className={`text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#181a1f] leading-tight ${
              reveal(90).className
            }`}
          >
            <span>{services.headingPart1}</span>
            <span className="text-[#da2838]">{services.headingHighlight}</span>
            <span>{services.headingPart2}</span>
          </h2>

          <p
            style={reveal(180).style}
            className={`mt-3 sm:mt-4 text-sm sm:text-base text-[#525a62] leading-relaxed ${
              reveal(180).className
            }`}
          >
            {services.subtitle}
          </p>
        </div>

        <div
          style={reveal(260).style}
          className={`mt-10 sm:mt-12 bg-white rounded-2xl sm:rounded-3xl shadow-[0_8px_35px_-12px_rgba(0,0,0,0.06)] border border-gray-100/90 px-4 sm:px-8 lg:px-10 py-2 sm:py-3 ${
            reveal(260).className
          }`}
        >
          {services.items.map((item, index) => {
            const isOpen = openId === item.id;
            const rowDelay = 380 + index * 110;
            return (
              <div
                key={item.id}
                style={{ transitionDelay: isVisible ? `${rowDelay}ms` : "0ms" }}
                className={`relative border-b border-gray-200/80 last:border-b-0 transition-[opacity,transform] duration-700 ${EASE} motion-reduce:transition-none ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-0 bottom-[-1px] h-[2px] w-full origin-left bg-[#da2838] transition-transform duration-700 ${EASE} motion-reduce:transition-none ${
                    isOpen ? "scale-x-100" : "scale-x-0"
                  }`}
                />

                <button
                  type="button"
                  onClick={() => handleToggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`service-panel-${item.id}`}
                  className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#da2838]/40 focus-visible:ring-offset-2 rounded-lg"
                >
                  <div className="flex items-center min-w-0">
                    <span
                      className={`text-lg sm:text-xl font-bold text-[#da2838] tracking-tight shrink-0 transition-transform duration-500 ${EASE} motion-reduce:transition-none group-hover:-translate-y-px`}
                    >
                      {item.number}
                    </span>
                    <span
                      className={`w-[1px] bg-gray-200 mx-4 sm:mx-6 shrink-0 transition-[height,background-color] duration-500 ${EASE} motion-reduce:transition-none ${
                        isOpen ? "h-7 bg-[#da2838]/40" : "h-5 group-hover:h-7"
                      }`}
                    />
                    <span
                      className={`text-lg sm:text-xl lg:text-[22px] font-bold text-[#181a1f] group-hover:text-[#da2838] transition-[color,transform] duration-300 ${EASE} motion-reduce:transition-none group-hover:translate-x-1 truncate ${
                        isOpen ? "translate-x-0" : ""
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>

                  <span
                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center shrink-0 transition-[background-color,border-color,color,box-shadow,transform] duration-500 ${EASE} motion-reduce:transition-none group-active:scale-95 ${
                      isOpen
                        ? "bg-[#da2838] text-white shadow-sm shadow-[#da2838]/30"
                        : "bg-white border border-gray-200 text-[#181a1f] group-hover:border-[#da2838] group-hover:text-[#da2838]"
                    }`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`w-4 h-4 sm:w-[18px] sm:h-[18px] transition-transform duration-500 ${EASE} motion-reduce:transition-none ${
                        isOpen ? "rotate-90" : "group-hover:translate-x-0.5"
                      }`}
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </button>

                <div
                  id={`service-panel-${item.id}`}
                  role="region"
                  className={`grid transition-[grid-template-rows,opacity] duration-700 ${EASE} motion-reduce:transition-none ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 pb-7 pt-1">
                      <div
                        style={{ transitionDelay: isOpen ? "120ms" : "0ms" }}
                        className={`lg:col-span-6 bg-[#17191d] rounded-2xl p-6 sm:p-8 flex flex-col justify-between border-b-[3px] border-[#da2838] shadow-sm transition-[opacity,transform] duration-700 ${EASE} motion-reduce:transition-none ${
                          isOpen
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-3"
                        }`}
                      >
                        <p className="text-sm sm:text-[15px] text-gray-300 leading-relaxed font-normal">
                          {item.description}
                        </p>

                        <div
                          style={{ transitionDelay: isOpen ? "260ms" : "0ms" }}
                          className={`border-t border-gray-700/70 my-5 sm:my-6 origin-left transition-transform duration-700 ${EASE} motion-reduce:transition-none ${
                            isOpen ? "scale-x-100" : "scale-x-0"
                          }`}
                        />

                        <div className="flex flex-wrap gap-3">
                          {item.features.map((feature, featureIndex) => (
                            <span
                              key={feature}
                              style={{
                                transitionDelay: isOpen
                                  ? `${340 + featureIndex * 80}ms`
                                  : "0ms",
                              }}
                              className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#1f2228] border border-gray-700/80 text-white text-xs sm:text-[13px] font-medium hover:border-[#da2838]/70 hover:-translate-y-0.5 transition-[opacity,transform,border-color] duration-500 ${EASE} motion-reduce:transition-none ${
                                isOpen
                                  ? "opacity-100 translate-y-0"
                                  : "opacity-0 translate-y-2"
                              }`}
                            >
                              <span className="w-4 h-4 rounded-full bg-[#da2838] flex items-center justify-center shrink-0">
                                <svg
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="3"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="w-2.5 h-2.5 text-white"
                                >
                                  <path d="M20 6 9 17l-5-5" />
                                </svg>
                              </span>
                              <span>{feature}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      <div
                        style={{ transitionDelay: isOpen ? "200ms" : "0ms" }}
                        className={`lg:col-span-6 relative rounded-2xl overflow-hidden bg-gray-100 min-h-[220px] sm:min-h-[260px] group transition-[opacity,transform] duration-1000 ${EASE} motion-reduce:transition-none ${
                          isOpen
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-3"
                        }`}
                      >
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className={`object-cover transition-transform duration-[1200ms] ${EASE} motion-reduce:transition-none ${
                            isOpen ? "scale-100" : "scale-110"
                          } group-hover:scale-[1.04]`}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
