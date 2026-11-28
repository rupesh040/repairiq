"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import contentData from "@/data/content.json";
import { ContentData, BannerVariant } from "@/data/type";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function useInView<T extends HTMLElement>(threshold = 0.15) {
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

export default function Hero() {
  const typedContent = contentData as unknown as ContentData;
  const banner: BannerVariant =
    typedContent.NexOilGas?.sections.Banner?.variants.NexOilGasBanner1 ??
    typedContent.RepairIQ?.sections.Banner?.variants.RepairIQBanner1 ?? {
      badge: "PROFESSIONAL MOBILE REPAIR SERVICES",
      headingPart1: "Trusted ",
      headingHighlight: "Mobile Repair",
      headingPart2: "Solutions for Every",
      headingPart3: "Device",
      descriptionPrefix: "At ",
      descriptionBrand: "REPAIRIQ",
      descriptionSuffix:
        ", we deliver fast, reliable, and expert repair services to get your smartphone back to perfect performance.",
      fullDescription:
        "At REPAIRIQ, we deliver fast, reliable, and expert repair services to get your smartphone back to perfect performance.",
      image: "/hero.webp",
      imageAlt: "Trusted Mobile Repair Solutions",
    };

  const { ref: textRef, inView: textIn } = useInView<HTMLDivElement>(0.2);
  const { ref: imageRef, inView: imageIn } = useInView<HTMLDivElement>(0.1);

  const delay = (ms: number) => ({
    transitionDelay: `${ms}ms`,
    transitionTimingFunction: EASE,
  });

  const fadeUp = (visible: boolean) =>
    `transition-[opacity,transform] duration-[900ms] motion-reduce:transition-none ${
      visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
    }`;

  const lineReveal = (visible: boolean) =>
    `block transition-transform duration-[1000ms] motion-reduce:transition-none ${
      visible ? "translate-y-0" : "translate-y-[115%]"
    }`;

  return (
    <section className="relative w-full bg-[#17181c] text-white overflow-hidden">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-32 left-1/4 h-[460px] w-[460px] rounded-full bg-[#da2838]/10 blur-3xl transition-opacity duration-[1800ms] ease-out motion-reduce:transition-none ${
          textIn ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        ref={textRef}
        className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-18"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-12">
          <div className="max-w-2xl lg:max-w-xl xl:max-w-2xl">
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              <span
                className={`w-7 h-[2.5px] bg-[#da2838] rounded-full inline-block origin-left transition-transform duration-[800ms] motion-reduce:transition-none ${
                  textIn ? "scale-x-100" : "scale-x-0"
                }`}
                style={delay(0)}
              />
              <span
                className={`text-[11px] sm:text-[13px] font-bold tracking-[0.16em] uppercase text-gray-300 transition-[opacity,transform] duration-[900ms] motion-reduce:transition-none ${
                  textIn ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
                }`}
                style={delay(120)}
              >
                {banner.badge}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] xl:text-[52px] font-extrabold tracking-tight leading-[1.12]">
              <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                <span className={lineReveal(textIn)} style={delay(200)}>
                  <span className="text-white">{banner.headingPart1}</span>
                  <span className="text-[#da2838]">{banner.headingHighlight}</span>
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em] mt-1 sm:mt-1.5">
                <span className={`${lineReveal(textIn)} text-white`} style={delay(310)}>
                  {banner.headingPart2}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em] mt-1 sm:mt-1.5">
                <span className={`${lineReveal(textIn)} text-white`} style={delay(420)}>
                  {banner.headingPart3}
                </span>
              </span>
            </h1>
          </div>

          <div
            className={`hidden lg:block w-[1px] bg-gray-700/60 self-stretch my-3 shrink-0 origin-top transition-transform duration-[1100ms] motion-reduce:transition-none ${
              textIn ? "scale-y-100" : "scale-y-0"
            }`}
            style={delay(350)}
          />

          <div
            className={`max-w-md xl:max-w-lg lg:pl-2 ${fadeUp(textIn)}`}
            style={delay(560)}
          >
            <p className="text-sm sm:text-base lg:text-[16px] xl:text-[17px] text-gray-300 leading-relaxed font-normal">
              <span>{banner.descriptionPrefix}</span>
              <strong className="font-bold text-white tracking-wide transition-colors duration-300 hover:text-[#da2838]">
                {banner.descriptionBrand}
              </strong>
              <span>{banner.descriptionSuffix}</span>
            </p>
          </div>
        </div>
      </div>

      <div
        ref={imageRef}
        className={`w-full relative overflow-hidden group transition-[opacity,transform] duration-[1400ms] motion-reduce:transition-none ${
          imageIn ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-6 scale-[1.03]"
        }`}
        style={delay(0)}
      >
        <Image
          src={banner.image}
          alt={banner.imageAlt}
          width={2170}
          height={725}
          priority
          className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.012]"
        />
      </div>
    </section>
  );
}