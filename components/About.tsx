"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import contentData from "@/data/content.json";
import { ContentData, AboutVariant } from "@/data/type";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

export default function About() {
  const typedContent = contentData as unknown as ContentData;
  const about: AboutVariant =
    typedContent.NexOilGas?.sections.About?.variants.NexOilGasAbout1 ??
    typedContent.RepairIQ?.sections.About?.variants.RepairIQAbout1 ?? {
      badge: "ABOUT REPAIRIQ",
      headingLine1: "Your Trusted Partner in",
      headingHighlight: "Mobile Repair",
      headingLine2: "Solutions",
      description:
        "At REPAIRIQ, we provide reliable, fast, and professional repair services for smartphones and other smart devices. Our skilled technicians, quality parts, and customer-first approach ensure your device gets the best care and performance.",
      missionBadge: "Our Mission:",
      missionQuote: "“Restore Devices, Keep You Connected”",
      image1: "/about-2.webp",
      image1Alt: "Precision chip repair",
      image2: "/about-1.webp",
      image2Alt: "Expert technician",
      image3: "/about-3.webp",
      image3Alt: "Screen installation",
    };

  const { ref, inView } = useInView<HTMLDivElement>(0.2);

  const delay = (ms: number) => ({
    transitionDelay: `${ms}ms`,
    transitionTimingFunction: EASE,
  });

  const fromLeft = `transition-[opacity,transform] duration-[1100ms] motion-reduce:transition-none ${
    inView
      ? "opacity-100 translate-x-0 scale-100"
      : "opacity-0 -translate-x-10 scale-[0.97]"
  }`;

  const fromRight = `transition-[opacity,transform] duration-[1100ms] motion-reduce:transition-none ${
    inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
  }`;

  const imageSettle = `absolute inset-0 transition-transform duration-[1600ms] motion-reduce:transition-none ${
    inView ? "scale-100" : "scale-[1.12]"
  }`;

  const lineReveal = `block transition-[transform,opacity] duration-[1100ms] motion-reduce:transition-none ${
    inView ? "translate-x-0 translate-y-0 opacity-100" : "translate-x-6 translate-y-[115%] opacity-0"
  }`;

  return (
    <section id="about-us" className="bg-white text-gray-900 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-18">
        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 xl:gap-16 items-start"
        >
          <div>
            <div className="flex items-end gap-4 sm:gap-5">
              <div className={`w-[44%] ${fromLeft}`} style={delay(160)}>
                <div className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-500 ease-out bg-gray-100 aspect-[7/5]">
                  <div className={imageSettle} style={delay(260)}>
                    <Image
                      src={about.image1}
                      alt={about.image1Alt}
                      fill
                      sizes="(max-width: 768px) 45vw, 22vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>

              <div className={`flex-1 min-w-0 ${fromLeft}`} style={delay(0)}>
                <div className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-500 ease-out bg-gray-100 aspect-[4/3]">
                  <div className={imageSettle} style={delay(100)}>
                    <Image
                      src={about.image2}
                      alt={about.image2Alt}
                      fill
                      sizes="(max-width: 768px) 55vw, 28vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 sm:gap-5 mt-4 sm:mt-5">
              <div className={`w-[56%] ${fromLeft}`} style={delay(300)}>
                <div className="group relative rounded-2xl p-4 sm:p-6 lg:p-7 bg-gradient-to-br from-[#da2838] to-[#b61a29] text-white shadow-md hover:shadow-xl hover:shadow-red-500/25 hover:-translate-y-1 transition-all duration-500 ease-out overflow-hidden min-h-[150px] sm:min-h-0 sm:aspect-[8/5] flex flex-col justify-between">
                  <div className="relative z-10">
                    <div className="w-10 h-10 mb-2 sm:mb-3 flex items-center justify-center text-white">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-700 ease-out group-hover:-rotate-12 group-hover:scale-110"
                      >
                        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                      </svg>
                    </div>
                    <span className="block text-xs sm:text-[13px] font-medium text-white/90 tracking-wide mb-1">
                      {about.missionBadge}
                    </span>
                    <h3 className="text-sm sm:text-lg lg:text-[19px] font-bold leading-snug tracking-tight text-white">
                      {about.missionQuote}
                    </h3>
                  </div>

                  <svg
                    aria-hidden="true"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="absolute inset-0 h-full w-full pointer-events-none transition-transform duration-700 ease-out group-hover:translate-x-2"
                  >
                    <path
                      d="M42 100 C 68 94, 90 80, 100 58 L 100 100 Z"
                      fill="rgba(255,255,255,0.1)"
                    />
                    <path
                      d="M58 100 C 78 95, 93 85, 100 72 L 100 100 Z"
                      fill="rgba(255,255,255,0.12)"
                    />
                  </svg>
                </div>
              </div>

              <div className={`flex-1 min-w-0 ${fromLeft}`} style={delay(440)}>
                <div className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-500 ease-out bg-gray-100 aspect-[4/3]">
                  <div className={imageSettle} style={delay(540)}>
                    <Image
                      src={about.image3}
                      alt={about.image3Alt}
                      fill
                      sizes="(max-width: 768px) 44vw, 22vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:pl-4 xl:pl-8 lg:pt-6 xl:pt-8">
            <div className="flex items-center gap-3 mb-4">
              <span
                className={`w-7 h-[2.5px] bg-[#da2838] rounded-full inline-block origin-right transition-transform duration-[900ms] motion-reduce:transition-none ${
                  inView ? "scale-x-100" : "scale-x-0"
                }`}
                style={delay(250)}
              />
              <span
                className={`text-[12px] sm:text-[13px] font-bold tracking-[0.16em] uppercase text-gray-900 ${fromRight}`}
                style={delay(350)}
              >
                {about.badge}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-gray-900 leading-[1.18] mb-6">
              <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                <span className={lineReveal} style={delay(450)}>
                  {about.headingLine1}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                <span className={lineReveal} style={delay(570)}>
                  <span className="text-[#da2838]">{about.headingHighlight}</span>{" "}
                  <span>{about.headingLine2}</span>
                </span>
              </span>
            </h2>

            <p
              className={`text-base sm:text-[16px] lg:text-[17px] text-gray-700 leading-relaxed font-normal ${fromRight}`}
              style={delay(750)}
            >
              {about.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}