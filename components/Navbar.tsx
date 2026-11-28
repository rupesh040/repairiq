"use client";

import { MouseEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import contentData from "@/data/content.json";
import { ContentData, HeaderVariant } from "@/data/type";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 3.5A1.5 1.5 0 013.5 2h1.148a1.5 1.5 0 011.465 1.175l.716 3.223a1.5 1.5 0 01-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 006.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 011.767-1.052l3.223.716A1.5 1.5 0 0118 15.352V16.5a1.5 1.5 0 01-1.5 1.5H15c-1.149 0-2.263-.15-3.326-.43A13.022 13.022 0 012.43 8.326 13.019 13.019 0 012 5V3.5z" />
    </svg>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const typedContent = contentData as unknown as ContentData;
  const header: HeaderVariant =
    typedContent.NexOilGas?.sections.Header.variants.NexOilGasHeader1 ??
    typedContent.RepairIQ?.sections.Header.variants.RepairIQHeader1 ?? {
      logo: "/logo.png",
      logoAlt: "RepairIQ",
      links: [],
      button: "Contact Us",
      buttonHref: "#contact",
    };

  const defaultHref =
    header.links.find((l) => l.active)?.href ?? header.links[0]?.href ?? "/";
  const [activeHref, setActiveHref] = useState<string>(defaultHref);
  const scrollLockUntilRef = useRef<number>(0);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const updateScrollState = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const scrolled = scrollY > 15;
      setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));

      if (Date.now() < scrollLockUntilRef.current) {
        return;
      }

      const trackedHrefs = header.links
        .filter((link) => link.href.startsWith("#"))
        .map((link) => link.href);

      if (
        header.buttonHref.startsWith("#") &&
        !trackedHrefs.includes(header.buttonHref)
      ) {
        trackedHrefs.push(header.buttonHref);
      }

      const navHeight = headerRef.current?.getBoundingClientRect().height ?? 80;
      const focalY =
        navHeight +
        Math.min(Math.max((window.innerHeight - navHeight) * 0.4, 140), 340);

      let current = defaultHref;

      if (scrollY > 30) {
        for (const href of trackedHrefs) {
          const el = document.getElementById(href.slice(1));
          if (!el) continue;
          if (el.getBoundingClientRect().top <= focalY) {
            current = href;
          }
        }

        if (
          window.innerHeight + scrollY >=
          document.documentElement.scrollHeight - 4
        ) {
          const lastHref = trackedHrefs[trackedHrefs.length - 1];
          const lastEl = lastHref
            ? document.getElementById(lastHref.slice(1))
            : null;
          if (
            lastHref &&
            lastEl &&
            lastEl.getBoundingClientRect().top <= window.innerHeight * 0.65
          ) {
            current = lastHref;
          }
        }
      }

      setActiveHref((prev) => (prev !== current ? current : prev));
    };

    const handleScrollEnd = () => {
      scrollLockUntilRef.current = 0;
      updateScrollState();
    };

    const frame = requestAnimationFrame(updateScrollState);
    window.addEventListener("scroll", updateScrollState, { passive: true });
    document.addEventListener("scroll", updateScrollState, {
      passive: true,
      capture: true,
    });
    window.addEventListener("resize", updateScrollState, { passive: true });
    window.addEventListener("scrollend", handleScrollEnd, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScrollState);
      document.removeEventListener("scroll", updateScrollState, {
        capture: true,
      });
      window.removeEventListener("resize", updateScrollState);
      window.removeEventListener("scrollend", handleScrollEnd);
    };
  }, [defaultHref, header.buttonHref, header.links]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const revealState = mounted
    ? "opacity-100 translate-y-0"
    : "opacity-0 -translate-y-2";
  const revealBase =
    "transition-[opacity,transform] duration-700 motion-reduce:transition-none motion-reduce:transform-none";
  const delay = (ms: number) => ({
    transitionDelay: `${ms}ms`,
    transitionTimingFunction: EASE,
  });

  const handleSmoothScroll = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileMenuOpen(false);
    if (href === "/") {
      e.preventDefault();
      scrollLockUntilRef.current = Date.now() + 800;
      setActiveHref("/");
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.pushState(null, "", "/");
      return;
    }
    if (href.startsWith("#")) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        e.preventDefault();
        scrollLockUntilRef.current = Date.now() + 800;
        setActiveHref(href);
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.pushState(null, "", href);
      }
    }
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full transition-[padding,background-color,box-shadow,border-color] duration-500 motion-reduce:transition-none ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-[0_4px_20px_-4px_rgba(0,0,0,0.08)] py-3 border-b border-gray-100"
          : "bg-white shadow-none py-4 border-b border-transparent"
      }`}
      style={{ transitionTimingFunction: EASE }}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className={`${revealBase} ${revealState}`} style={delay(0)}>
            <Link
              href="/"
              onClick={(e) => handleSmoothScroll(e, "/")}
              className="flex items-center transition-all duration-300 hover:opacity-90 hover:scale-[1.02] active:scale-[0.99]"
            >
              <Image
                src={header.logo}
                alt={header.logoAlt}
                width={220}
                height={68}
                priority
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-7 lg:space-x-10">
            {header.links.map((link, index) => {
              const isActive = activeHref === link.href;
              return (
                <div
                  key={link.name}
                  className={`${revealBase} ${revealState}`}
                  style={delay(120 + index * 70)}
                >
                  <Link
                    href={link.href}
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                    className="group relative inline-flex flex-col items-center py-2"
                  >
                    <span
                      className={`text-[15px] font-semibold tracking-normal transition-all duration-300 group-hover:-translate-y-px ${
                        isActive
                          ? "text-[#da2838]"
                          : "text-[#212529] group-hover:text-[#da2838]"
                      }`}
                    >
                      {link.name}
                    </span>
                    <span
                      className={`absolute bottom-0 left-0 h-[2.5px] w-full origin-left rounded-full bg-[#da2838] transition-transform duration-500 motion-reduce:transition-none ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                      style={{ transitionTimingFunction: EASE }}
                    />
                  </Link>
                </div>
              );
            })}
          </nav>

          <div
            className={`hidden md:flex items-center ${revealBase} ${revealState}`}
            style={delay(120 + header.links.length * 70)}
          >
            <Link
              href={header.buttonHref}
              onClick={(e) => handleSmoothScroll(e, header.buttonHref)}
              className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden bg-[#da2838] hover:bg-[#c52231] text-white text-[15px] font-semibold px-6 py-2.5 rounded-lg shadow-sm hover:shadow-lg hover:shadow-[#da2838]/25 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-300 ease-out ${
                activeHref === header.buttonHref
                  ? "ring-2 ring-[#da2838]/40 ring-offset-2"
                  : ""
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-700 ease-out group-hover:left-[130%]"
              />
              <PhoneIcon className="relative h-[18px] w-[18px] transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
              <span className="relative">{header.button}</span>
            </Link>
          </div>

          <div
            className={`flex md:hidden items-center ${revealBase} ${revealState}`}
            style={delay(120)}
          >
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-700 hover:text-black hover:bg-gray-100 active:scale-95 transition-all duration-200 focus:outline-none"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span
                  className={`block h-0.5 w-full bg-current rounded-full transition-all duration-300 ${
                    mobileMenuOpen ? "rotate-45 translate-y-[9px]" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-full bg-current rounded-full transition-all duration-300 ${
                    mobileMenuOpen ? "opacity-0 scale-x-0" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-full bg-current rounded-full transition-all duration-300 ${
                    mobileMenuOpen ? "-rotate-45 -translate-y-[9px]" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      <div
        className={`md:hidden grid transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none ${
          mobileMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
        style={{ transitionTimingFunction: EASE }}
      >
        <div className="overflow-hidden">
          <div className="px-4 pt-3 pb-6 space-y-1 bg-white border-t border-gray-100 shadow-lg">
            {header.links.map((link, index) => {
              const isActive = activeHref === link.href;
              return (
                <div
                  key={link.name}
                  className={`transition-[opacity,transform] duration-500 motion-reduce:transition-none ${
                    mobileMenuOpen
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 -translate-y-2"
                  }`}
                  style={delay(mobileMenuOpen ? 80 + index * 55 : 0)}
                >
                  <Link
                    href={link.href}
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                    className={`block px-3 py-2.5 rounded-md text-base font-semibold transition-all duration-200 hover:translate-x-1 ${
                      isActive
                        ? "text-[#da2838] bg-red-50/60"
                        : "text-[#212529] hover:text-[#da2838] hover:bg-gray-50"
                    }`}
                  >
                    {link.name}
                  </Link>
                </div>
              );
            })}
            <div
              className={`pt-3 px-3 transition-[opacity,transform] duration-500 motion-reduce:transition-none ${
                mobileMenuOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-2"
              }`}
              style={delay(mobileMenuOpen ? 80 + header.links.length * 55 : 0)}
            >
              <Link
                href={header.buttonHref}
                onClick={(e) => handleSmoothScroll(e, header.buttonHref)}
                className="group flex w-full items-center justify-center gap-2.5 bg-[#da2838] hover:bg-[#c52231] text-white text-[15px] font-semibold py-2.5 rounded-lg shadow-sm active:scale-[0.98] transition-all duration-300"
              >
                <PhoneIcon className="h-[18px] w-[18px] transition-transform duration-300 group-hover:-rotate-12" />
                {header.button}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}