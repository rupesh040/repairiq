"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import contentData from "@/data/content.json";
import { ContentData, WhyChooseUsIcon, WhyChooseUsVariant } from "@/data/type";

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

function FeatureIcon({ icon }: { icon: WhyChooseUsIcon }) {
  if (icon === "technician") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <path d="M8 9a4 4 0 0 1 8 0v1a4 4 0 0 1-8 0V9Z" />
        <path d="M7 8.5c0-2.8 2.2-4.5 5-4.5s5 1.7 5 4.5" />
        <path d="M6 8.5h12" />
        <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
        <path d="M9.5 16.5 12 19l2.5-2.5" />
      </svg>
    );
  }
  if (icon === "stopwatch") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <circle cx="13.5" cy="13.5" r="7" />
        <path d="M13.5 10v3.5l2.2 1.5" />
        <path d="M11.5 3.5h4" />
        <path d="M13.5 3.5v3" />
        <path d="M3 11h3" />
        <path d="M2 14h4" />
        <path d="M3.5 17h3" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-6 h-6"
    >
      <path d="M12 3 5 6v6c0 4.5 3 8.2 7 9.5 4-1.3 7-5 7-9.5V6l-7-3Z" />
      <path d="m9.5 12 1.8 1.8 3.5-3.6" />
    </svg>
  );
}

export default function WhyChooseUs() {
  const typedContent = contentData as unknown as ContentData;
  const whyChooseUs: WhyChooseUsVariant =
    typedContent.NexOilGas?.sections.WhyChooseUs?.variants.NexOilGasWhyChooseUs1 ??
    typedContent.RepairIQ?.sections.WhyChooseUs?.variants.RepairIQWhyChooseUs1 ?? {
      badge: "",
      headingLine1: "",
      headingHighlight: "",
      headingLine2Suffix: "",
      description: "",
      items: [],
    };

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

  const delay = (ms: number) => ({
    transitionDelay: isVisible ? `${ms}ms` : "0ms",
  });

  const fade = `transition-[opacity,transform] duration-700 ${EASE} motion-reduce:transition-none`;

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      className="bg-white text-[#181a1f] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto py-18 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
          <div className="lg:max-w-xl">
            <div
              style={delay(0)}
              className={`flex items-center gap-3 mb-3 sm:mb-4 ${fade} ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <span
                style={delay(200)}
                className={`h-[2.5px] bg-[#da2838] rounded-full inline-block origin-left transition-[width] duration-1000 ${EASE} motion-reduce:transition-none ${
                  isVisible ? "w-7" : "w-0"
                }`}
              />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#212529]">
                {whyChooseUs.badge}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#181a1f] leading-[1.15]">
              <span
                style={delay(100)}
                className={`block ${fade} ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                }`}
              >
                {whyChooseUs.headingLine1}
              </span>
              <span
                style={delay(200)}
                className={`block ${fade} ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                }`}
              >
                <span className="text-[#da2838]">{whyChooseUs.headingHighlight}</span>
                <span>{whyChooseUs.headingLine2Suffix}</span>
              </span>
            </h2>
          </div>

          <div
            style={delay(300)}
            className={`hidden lg:block w-[1px] bg-gray-200 self-stretch my-2 shrink-0 origin-top transition-transform duration-1000 ${EASE} motion-reduce:transition-none ${
              isVisible ? "scale-y-100" : "scale-y-0"
            }`}
          />

          <div className="lg:max-w-md xl:max-w-lg">
            <p
              style={delay(340)}
              className={`text-sm sm:text-base text-[#525a62] leading-relaxed font-normal ${fade} ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              {whyChooseUs.description}
            </p>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {whyChooseUs.items.map((item, idx) => {
            const base = 480 + idx * 140;
            return (
              <div
                key={item.id}
                style={delay(base)}
                className={`transition-[opacity,transform] duration-[900ms] ${EASE} motion-reduce:transition-none ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                <div
                  className={`group relative rounded-2xl overflow-hidden bg-gray-100 aspect-[1.12/1] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-[transform,box-shadow] duration-500 ${EASE} motion-reduce:transition-none`}
                >
                  <div
                    style={delay(base + 80)}
                    className={`absolute inset-0 transition-transform duration-[1400ms] ${EASE} motion-reduce:transition-none ${
                      isVisible ? "scale-100" : "scale-110"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={`object-cover transition-transform duration-700 ${EASE} motion-reduce:transition-none group-hover:scale-105`}
                    />
                  </div>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500"
                  />

                  <div
                    style={delay(base + 320)}
                    className={`absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5 ${fade} ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                    }`}
                  >
                    <div
                      className={`bg-white rounded-xl shadow-[0_6px_25px_-5px_rgba(0,0,0,0.18)] flex items-center overflow-hidden transition-transform duration-500 ${EASE} motion-reduce:transition-none group-hover:-translate-y-0.5`}
                    >
                      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#da2838] group-hover:bg-[#c52231] text-white flex items-center justify-center shrink-0 transition-colors duration-300">
                        <span
                          className={`inline-flex transition-transform duration-500 ${EASE} motion-reduce:transition-none group-hover:scale-110`}
                        >
                          <FeatureIcon icon={item.icon} />
                        </span>
                      </div>
                      <span className="flex-1 px-4 text-center font-bold text-[#181a1f] text-sm sm:text-[15px] lg:text-base tracking-tight">
                        {item.title}
                      </span>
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
