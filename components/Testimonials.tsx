"use client";

import {
  CSSProperties,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import contentData from "@/data/content.json";
import { ContentData, TestimonialsVariant } from "@/data/type";

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const CLONES = 3;
const DURATION = 700;
const AUTOPLAY_MS = 5200;

export default function Testimonials() {
  const typedContent = contentData as unknown as ContentData;
  const testimonials: TestimonialsVariant =
    typedContent.NexOilGas?.sections.Testimonials?.variants.NexOilGasTestimonials1 ??
    typedContent.RepairIQ?.sections.Testimonials?.variants.RepairIQTestimonials1 ?? {
      badge: "",
      headingPart1: "",
      headingHighlight: "",
      headingPart2: "",
      subtitle: "",
      items: [],
    };

  const items = testimonials.items;
  const total = items.length;

  const slides = useMemo(
    () =>
      total === 0
        ? []
        : Array.from(
            { length: total + CLONES * 2 },
            (_, i) => items[(((i - CLONES) % total) + total) % total]
          ),
    [items, total]
  );

  const [isVisible, setIsVisible] = useState(false);
  const [index, setIndex] = useState(CLONES);
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const lockRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const pausedRef = useRef(false);
  const touchStartRef = useRef<number | null>(null);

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

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const go = useCallback(
    (direction: 1 | -1) => {
      if (lockRef.current || total < 2) {
        return;
      }
      lockRef.current = true;
      setAnimate(true);
      setIndex((prev) => prev + direction);
      timerRef.current = window.setTimeout(() => {
        setAnimate(false);
        setIndex((prev) => {
          if (prev < CLONES) {
            return prev + total;
          }
          if (prev >= CLONES + total) {
            return prev - total;
          }
          return prev;
        });
        window.requestAnimationFrame(() => {
          lockRef.current = false;
        });
      }, DURATION + 30);
    },
    [total]
  );

  useEffect(() => {
    if (!isVisible || total < 2) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const id = window.setInterval(() => {
      if (!pausedRef.current && !document.hidden) {
        go(1);
      }
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [isVisible, total, go]);

  const delay = (ms: number) => ({
    transitionDelay: isVisible ? `${ms}ms` : "0ms",
  });

  const fade = `transition-[opacity,transform] duration-700 ${EASE} motion-reduce:transition-none`;

  const activeNumber =
    total === 0 ? 0 : ((((index - CLONES) % total) + total) % total) + 1;

  const navButton = `group w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white border border-gray-200 text-[#181a1f] flex items-center justify-center shadow-sm cursor-pointer hover:bg-[#da2838] hover:border-[#da2838] hover:text-white hover:shadow-md hover:shadow-[#da2838]/25 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#da2838]/40 focus-visible:ring-offset-2 transition-[background-color,border-color,color,box-shadow,transform] duration-300 ${EASE} motion-reduce:transition-none`;

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="bg-[#fafafa] text-[#181a1f] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto py-18 px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <div
            style={delay(0)}
            className={`inline-flex items-center justify-center gap-3 mb-3 ${fade} ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span
              style={delay(200)}
              className={`h-[2px] bg-[#da2838] rounded-full inline-block transition-[width] duration-1000 ${EASE} motion-reduce:transition-none ${
                isVisible ? "w-7" : "w-0"
              }`}
            />
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#212529]">
              {testimonials.badge}
            </span>
          </div>

          <h2
            style={delay(90)}
            className={`text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#181a1f] leading-tight ${fade} ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            <span>{testimonials.headingPart1}</span>
            <span className="text-[#da2838]">{testimonials.headingHighlight}</span>
            <span>{testimonials.headingPart2}</span>
          </h2>

          <p
            style={delay(180)}
            className={`mt-3 sm:mt-4 text-sm sm:text-base text-[#525a62] leading-relaxed ${fade} ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {testimonials.subtitle}
          </p>
        </div>

        <div
          className="mt-10 sm:mt-12 [--gap:1.5rem] sm:[--gap:1.75rem] [--pv:1] md:[--pv:3]"
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
          onFocus={() => {
            pausedRef.current = true;
          }}
          onBlur={() => {
            pausedRef.current = false;
          }}
        >
          <div
            className="overflow-x-clip"
            onTouchStart={(event) => {
              touchStartRef.current = event.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              const start = touchStartRef.current;
              touchStartRef.current = null;
              if (start === null) {
                return;
              }
              const diff = (event.changedTouches[0]?.clientX ?? start) - start;
              if (Math.abs(diff) > 48) {
                go(diff < 0 ? 1 : -1);
              }
            }}
          >
            <div
              style={
                {
                  "--i": index,
                  transform:
                    "translateX(calc(var(--i) * -1 * (100% + var(--gap)) / var(--pv)))",
                } as CSSProperties
              }
              className={`flex gap-[var(--gap)] ${
                animate
                  ? `transition-transform duration-700 ${EASE} motion-reduce:transition-none`
                  : ""
              }`}
            >
              {slides.map((item, i) => {
                const isClone = i < CLONES || i >= CLONES + total;
                const slot = Math.min(Math.max(i - CLONES, 0), 2);
                const base = 320 + slot * 140;
                return (
                  <div
                    key={`${item.id}-${i}`}
                    aria-hidden={isClone}
                    style={{
                      ...delay(base),
                      width:
                        "calc((100% - (var(--pv) - 1) * var(--gap)) / var(--pv))",
                    }}
                    className={`flex flex-none transition-[opacity,transform] duration-[900ms] ${EASE} motion-reduce:transition-none ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
                  >
                    <div
                      className={`group w-full bg-white rounded-2xl p-6 sm:p-7 border border-gray-100 hover:border-[#da2838]/15 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.12)] hover:-translate-y-1.5 transition-[transform,box-shadow,border-color] duration-500 ${EASE} motion-reduce:transition-none flex flex-col justify-between`}
                    >
                      <div>
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-11 h-11 rounded-xl bg-[#fef1f2] text-[#da2838] flex items-center justify-center shrink-0 transition-transform duration-500 ${EASE} motion-reduce:transition-none group-hover:scale-105`}
                          >
                            <svg
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              className="w-5 h-5"
                            >
                              <path d="M10 7H6a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2H5v2h1a4 4 0 0 0 4-4V7Zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2h-1v2h1a4 4 0 0 0 4-4V7Z" />
                            </svg>
                          </div>

                          <div
                            className="flex items-center gap-1"
                            aria-label={`${item.rating} out of 5 stars`}
                          >
                            {Array.from({ length: item.rating }).map((_, starIdx) => (
                              <svg
                                key={starIdx}
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                style={delay(base + 300 + starIdx * 70)}
                                className={`w-4 h-4 text-[#da2838] transition-[opacity,transform] duration-500 ${EASE} motion-reduce:transition-none ${
                                  isVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
                                }`}
                              >
                                <path d="M12 2.5l2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.45l-5.87 3.09 1.12-6.53L2.51 9.39l6.56-.95L12 2.5z" />
                              </svg>
                            ))}
                          </div>
                        </div>

                        <p
                          style={delay(base + 200)}
                          className={`mt-5 text-sm sm:text-[15px] text-[#212529] leading-relaxed font-normal ${fade} ${
                            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                          }`}
                        >
                          {item.quote}
                        </p>
                      </div>

                      <div>
                        <div
                          style={delay(base + 350)}
                          className={`border-t border-gray-100 my-5 origin-left transition-transform duration-1000 ${EASE} motion-reduce:transition-none ${
                            isVisible ? "scale-x-100" : "scale-x-0"
                          }`}
                        />

                        <div className="flex items-center gap-4">
                          <div className="relative w-14 h-14 shrink-0">
                            <div
                              style={delay(base + 450)}
                              className={`absolute -inset-0.5 pointer-events-none transition-[transform,opacity] duration-1000 ${EASE} motion-reduce:transition-none ${
                                isVisible ? "-rotate-12 opacity-100" : "-rotate-90 opacity-0"
                              }`}
                            >
                              <div
                                className={`w-full h-full rounded-full border-b-[3px] border-l-[3px] border-t-transparent border-r-transparent border-[#da2838] transition-transform duration-500 ${EASE} motion-reduce:transition-none group-hover:rotate-12`}
                              />
                            </div>
                            <div className="relative w-full h-full rounded-full overflow-hidden bg-gray-100">
                              <Image
                                src={item.image}
                                alt={item.imageAlt}
                                fill
                                sizes="56px"
                                className={`object-cover transition-transform duration-500 ${EASE} motion-reduce:transition-none group-hover:scale-105`}
                              />
                            </div>
                          </div>

                          <div
                            style={delay(base + 400)}
                            className={`${fade} ${
                              isVisible
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 -translate-x-2"
                            }`}
                          >
                            <h3 className="font-bold text-[#181a1f] text-[15px] sm:text-base leading-snug">
                              {item.name}
                            </h3>
                            <p className="text-xs sm:text-[13px] text-[#64748b] mt-0.5">
                              {item.role}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {total > 1 && (
            <div
              style={delay(900)}
              className={`mt-8 sm:mt-10 flex items-center justify-center gap-5 ${fade} ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className={navButton}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`w-4 h-4 sm:w-[18px] sm:h-[18px] transition-transform duration-300 ${EASE} motion-reduce:transition-none group-hover:-translate-x-0.5`}
                >
                  <path d="M19 12H5" />
                  <path d="m12 19-7-7 7-7" />
                </svg>
              </button>

              <span
                aria-live="off"
                className="text-sm font-bold tracking-[0.12em] text-[#64748b] tabular-nums select-none"
              >
                <span className="text-[#da2838]">
                  {String(activeNumber).padStart(2, "0")}
                </span>
                <span className="mx-2 text-gray-300">/</span>
                <span>{String(total).padStart(2, "0")}</span>
              </span>

              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className={navButton}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`w-4 h-4 sm:w-[18px] sm:h-[18px] transition-transform duration-300 ${EASE} motion-reduce:transition-none group-hover:translate-x-0.5`}
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
