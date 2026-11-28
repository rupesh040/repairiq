"use client";

import { MouseEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Montserrat } from "next/font/google";
import contentData from "@/data/content.json";
import { ContentData, FooterSocialItem, FooterVariant } from "@/data/type";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const RISE = `transition-[opacity,transform] duration-[800ms] ${EASE} motion-reduce:transition-none`;
const PARALLAX_MAX = 8;

const headingText =
  "font-semibold text-white tracking-tight leading-snug text-[clamp(1.0625rem,0.95rem+0.4vw,1.3125rem)]";
const bodyText = "text-[clamp(0.875rem,0.82rem+0.18vw,0.9375rem)] leading-5";
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#da2838] focus-visible:ring-offset-4 focus-visible:ring-offset-[#15181e]";
const linkClass = `group inline-flex items-center gap-3 min-h-11 lg:min-h-0 rounded-sm text-gray-300 hover:text-white active:text-white focus-visible:text-white transition-colors duration-300 motion-reduce:transition-none ${bodyText} ${focusRing}`;

function SocialIcon({ icon }: { icon: FooterSocialItem["icon"] }) {
  if (icon === "facebook") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    );
  }
  if (icon === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-[18px] h-[18px]"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  if (icon === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]" aria-hidden="true">
        <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]" aria-hidden="true">
      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45a2.75 2.75 0 0 0-1.94 1.94A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
    </svg>
  );
}

export default function Footer() {
  const typedContent = contentData as unknown as ContentData;
  const footer: FooterVariant =
    typedContent.NexOilGas?.sections.Footer?.variants.NexOilGasFooter1 ??
    typedContent.RepairIQ?.sections.Footer?.variants.RepairIQFooter1 ?? {
      logo: "/logo-light.png",
      logoAlt: "RepairIQ",
      description: "",
      quickLinksTitle: "",
      quickLinks: [],
      supportTitle: "",
      supportLinks: [],
      contactTitle: "",
      contactRows: [],
      copyright: "",
      social: [],
    };

  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef<HTMLElement | null>(null);
  const topWaveRef = useRef<HTMLDivElement | null>(null);
  const bottomWaveRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = footerRef.current;
    if (!element) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => setIsVisible(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const handleSmoothScroll = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.pushState(null, "", "/");
      return;
    }
    if (href.startsWith("#")) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.pushState(null, "", href);
      }
    }
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const element = footerRef.current;
      if (!element) {
        return;
      }
      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress = Math.min(
        1,
        Math.max(0, (viewport - rect.top) / (viewport + rect.height))
      );
      const offset = (progress - 0.5) * 2 * PARALLAX_MAX;
      if (topWaveRef.current) {
        topWaveRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
      if (bottomWaveRef.current) {
        bottomWaveRef.current.style.transform = `translate3d(0, ${-offset}px, 0)`;
      }
    };
    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  const delay = (ms: number) => ({
    transitionDelay: isVisible ? `${ms}ms` : "0ms",
  });

  const rise = isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4";

  const maskRise = isVisible ? "translate-y-0" : "translate-y-full";

  const drawY = isVisible ? "scale-y-100" : "scale-y-0";

  const drawX = isVisible ? "scale-x-100" : "scale-x-0";

  const waveSize = "w-[clamp(7rem,12vw,11.5rem)]";

  return (
    <footer
      ref={footerRef}
      aria-labelledby="footer-heading"
      className={`${montserrat.className} relative bg-[#15181e] text-white overflow-hidden`}
    >
      <h2 id="footer-heading" className="sr-only">
        {footer.logoAlt}
      </h2>

      <div
        ref={topWaveRef}
        aria-hidden="true"
        className={`absolute -top-3 -right-3 ${waveSize} pointer-events-none select-none will-change-transform`}
      >
        <svg
          viewBox="0 0 240 110"
          fill="none"
          style={delay(200)}
          className={`block w-full h-auto transition-opacity duration-[1400ms] ${EASE} motion-reduce:transition-none ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden="true"
        >
          <path d="M240 0H12C70 40 155 72 240 88V0Z" fill="url(#footerTopRed)" />
          <defs>
            <linearGradient
              id="footerTopRed"
              x1="12"
              y1="0"
              x2="240"
              y2="88"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#8f131f" stopOpacity="0.85" />
              <stop offset="1" stopColor="#da2838" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div
        ref={bottomWaveRef}
        aria-hidden="true"
        className={`absolute -bottom-3 -left-3 ${waveSize} pointer-events-none select-none will-change-transform`}
      >
        <svg
          viewBox="0 0 240 110"
          fill="none"
          style={delay(350)}
          className={`block w-full h-auto transition-opacity duration-[1400ms] ${EASE} motion-reduce:transition-none ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden="true"
        >
          <path d="M0 110H228C170 70 85 38 0 22V110Z" fill="url(#footerBottomRed)" />
          <defs>
            <linearGradient
              id="footerBottomRed"
              x1="0"
              y1="22"
              x2="228"
              y2="110"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#da2838" />
              <stop offset="1" stopColor="#8f131f" stopOpacity="0.85" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto py-18 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[29fr_21fr_23fr_27fr] gap-x-8 gap-y-10 lg:gap-x-0">
          <div className="sm:col-span-2 lg:col-span-1 lg:pr-[clamp(1.5rem,2.4vw,2.5rem)]">
            <span
              style={{
                ...delay(100),
                clipPath: isVisible ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
              }}
              className={`inline-block transition-[clip-path] duration-[1100ms] ${EASE} motion-reduce:transition-none`}
            >
              <Link
                href="/"
                onClick={(e) => handleSmoothScroll(e, "/")}
                className={`inline-flex items-center rounded-sm transition-opacity duration-300 motion-reduce:transition-none hover:opacity-90 active:opacity-80 ${focusRing}`}
              >
                <Image
                  src={footer.logo}
                  alt={footer.logoAlt}
                  width={253}
                  height={79}
                  sizes="(min-width: 1024px) 256px, 208px"
                  className="h-16 sm:h-[4.5rem] lg:h-20 w-auto object-contain"
                />
              </Link>
            </span>
            <p
              style={delay(240)}
              className={`mt-6 max-w-[17.5rem] text-gray-300 text-balance ${bodyText} leading-relaxed ${RISE} ${rise}`}
            >
              {footer.description}
            </p>
          </div>

          <nav
            aria-labelledby="footer-quick-links"
            className="relative lg:pl-[clamp(1.75rem,3.2vw,3rem)]"
          >
            <span
              aria-hidden="true"
              style={delay(200)}
              className={`hidden lg:block absolute left-0 top-1 bottom-1 w-px bg-gray-600/60 origin-top transition-transform duration-[1200ms] ${EASE} motion-reduce:transition-none ${drawY}`}
            />
            <h3 id="footer-quick-links" className={`overflow-hidden pb-1 -mb-1 ${headingText}`}>
              <span
                style={delay(120)}
                className={`block text-balance transition-transform duration-[900ms] ${EASE} motion-reduce:transition-none ${maskRise}`}
              >
                {footer.quickLinksTitle}
              </span>
            </h3>
            <span
              aria-hidden="true"
              style={delay(300)}
              className={`block w-12 h-[3px] bg-[#da2838] rounded-full mt-3 mb-5 origin-left transition-transform duration-[900ms] ${EASE} motion-reduce:transition-none ${drawX}`}
            />
            <ul className="space-y-0 lg:space-y-3">
              {footer.quickLinks.map((link, idx) => (
                <li
                  key={link.name}
                  style={delay(380 + idx * 70)}
                  className={`${RISE} ${rise}`}
                >
                  <Link
                    href={link.href}
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                    className={linkClass}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`w-3.5 h-3.5 shrink-0 text-gray-300 group-hover:text-[#da2838] group-active:text-[#da2838] group-hover:translate-x-0.5 group-active:translate-x-0.5 transition-[transform,color] duration-300 ${EASE} motion-reduce:transition-none`}
                      aria-hidden="true"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                    <span
                      className={`transition-transform duration-300 ${EASE} motion-reduce:transition-none group-hover:translate-x-0.5`}
                    >
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav
            aria-labelledby="footer-support"
            className="relative lg:pl-[clamp(1.75rem,3.2vw,3rem)]"
          >
            <span
              aria-hidden="true"
              style={delay(320)}
              className={`hidden lg:block absolute left-0 top-1 bottom-1 w-px bg-gray-600/60 origin-top transition-transform duration-[1200ms] ${EASE} motion-reduce:transition-none ${drawY}`}
            />
            <h3 id="footer-support" className={`overflow-hidden pb-1 -mb-1 ${headingText}`}>
              <span
                style={delay(240)}
                className={`block text-balance transition-transform duration-[900ms] ${EASE} motion-reduce:transition-none ${maskRise}`}
              >
                {footer.supportTitle}
              </span>
            </h3>
            <span
              aria-hidden="true"
              style={delay(420)}
              className={`block w-12 h-[3px] bg-[#da2838] rounded-full mt-3 mb-5 origin-left transition-transform duration-[900ms] ${EASE} motion-reduce:transition-none ${drawX}`}
            />
            <ul className="space-y-0 lg:space-y-3">
              {footer.supportLinks.map((link, idx) => (
                <li
                  key={link.name}
                  style={delay(500 + idx * 70)}
                  className={`${RISE} ${rise}`}
                >
                  <Link
                    href={link.href}
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                    className={linkClass}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`w-3.5 h-3.5 shrink-0 text-gray-300 group-hover:text-[#da2838] group-active:text-[#da2838] group-hover:translate-x-0.5 group-active:translate-x-0.5 transition-[transform,color] duration-300 ${EASE} motion-reduce:transition-none`}
                      aria-hidden="true"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                    <span
                      className={`transition-transform duration-300 ${EASE} motion-reduce:transition-none group-hover:translate-x-0.5`}
                    >
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative sm:col-span-2 lg:col-span-1 lg:pl-[clamp(1.75rem,3.2vw,3rem)]">
            <span
              aria-hidden="true"
              style={delay(440)}
              className={`hidden lg:block absolute left-0 top-1 bottom-1 w-px bg-gray-600/60 origin-top transition-transform duration-[1200ms] ${EASE} motion-reduce:transition-none ${drawY}`}
            />
            <h3 id="footer-contact" className={`overflow-hidden pb-1 -mb-1 ${headingText}`}>
              <span
                style={delay(360)}
                className={`block text-balance transition-transform duration-[900ms] ${EASE} motion-reduce:transition-none ${maskRise}`}
              >
                {footer.contactTitle}
              </span>
            </h3>
            <span
              aria-hidden="true"
              style={delay(540)}
              className={`block w-12 h-[3px] bg-[#da2838] rounded-full mt-3 mb-5 origin-left transition-transform duration-[900ms] ${EASE} motion-reduce:transition-none ${drawX}`}
            />
            <address className="not-italic" aria-labelledby="footer-contact">
              <ul className="space-y-1 lg:space-y-3.5">
                {footer.contactRows.map((row, idx) => (
                  <li
                    key={row.id}
                    style={delay(620 + idx * 90)}
                    className={`flex items-center gap-3.5 ${RISE} ${rise}`}
                  >
                    <div
                      aria-hidden="true"
                      className={`group/icon w-9 h-9 rounded-lg bg-[#da2838] text-white flex items-center justify-center shrink-0`}
                    >
                      {row.icon === "phone" ? (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-4 h-4"
                        >
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                      ) : row.icon === "email" ? (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-4 h-4"
                        >
                          <rect width="20" height="16" x="2" y="4" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                      ) : (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-4 h-4"
                        >
                          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                      )}
                    </div>

                    <div
                      className={`flex flex-wrap items-center gap-x-2.5 gap-y-0 lg:gap-y-1 text-gray-200 ${bodyText}`}
                    >
                      {row.items.map((item, itemIdx) => (
                        <span key={item.label} className="inline-flex items-center gap-2.5">
                          <a
                            href={item.href}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className={`inline-flex items-center min-h-11 lg:min-h-0 rounded-sm hover:text-[#da2838] active:text-[#da2838] focus-visible:text-[#da2838] transition-colors duration-300 motion-reduce:transition-none ${focusRing}`}
                          >
                            {item.label}
                          </a>
                          {itemIdx < row.items.length - 1 && (
                            <span aria-hidden="true" className="text-gray-400">
                              |
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </address>
          </div>
        </div>

        <div className="mt-10 sm:mt-11">
          <div
            aria-hidden="true"
            style={delay(760)}
            className={`h-px w-full bg-gray-500/60 origin-left transition-transform duration-[1200ms] ${EASE} motion-reduce:transition-none ${drawX}`}
          />
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p
              style={delay(860)}
              className={`text-gray-300 text-center sm:text-left text-balance ${bodyText} ${RISE} ${rise}`}
            >
              {footer.copyright}
            </p>

            <nav aria-label="Social media">
              <ul className="flex items-center gap-3 lg:gap-4">
                {footer.social.map((item, idx) => (
                  <li
                    key={item.name}
                    style={delay(900 + idx * 70)}
                    className={`${RISE} ${rise}`}
                  >
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.name}
                      className={`w-11 h-11 lg:w-10 lg:h-10 rounded-lg border border-gray-300/70 text-gray-100 flex items-center justify-center hover:border-[#da2838] hover:bg-[#da2838] hover:text-white hover:-translate-y-0.5 active:border-[#da2838] active:bg-[#da2838] active:text-white active:scale-95 focus-visible:border-[#da2838] focus-visible:bg-[#da2838] transition-[transform,background-color,border-color,color] duration-300 ${EASE} motion-reduce:transition-none ${focusRing}`}
                    >
                      <SocialIcon icon={item.icon} />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
