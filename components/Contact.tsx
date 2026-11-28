"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import contentData from "@/data/content.json";
import { ContactVariant, ContentData } from "@/data/type";

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const labelClass = `block text-xs sm:text-[13px] font-semibold text-[#212529] mb-1.5 transition-colors duration-300 ${EASE} group-focus-within:text-[#da2838]`;

const fieldClass = `w-full h-11 rounded-lg border border-gray-200 bg-white px-3.5 text-sm text-[#181a1f] outline-none hover:border-gray-300 focus:border-[#da2838] focus:ring-2 focus:ring-[#da2838]/15 transition-[border-color,box-shadow] duration-300 ${EASE}`;

const selectClass = `w-full h-11 appearance-none rounded-lg border border-gray-200 bg-white pl-3.5 pr-10 text-sm text-[#181a1f] outline-none hover:border-gray-300 focus:border-[#da2838] focus:ring-2 focus:ring-[#da2838]/15 transition-[border-color,box-shadow] duration-300 ${EASE} cursor-pointer`;

const chevronClass = `w-4 h-4 text-gray-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-[transform,color] duration-300 ${EASE} group-focus-within:rotate-180 group-focus-within:text-[#da2838]`;

export default function Contact() {
  const typedContent = contentData as unknown as ContentData;
  const contact: ContactVariant =
    typedContent.NexOilGas?.sections.Contact?.variants.NexOilGasContact1 ??
    typedContent.RepairIQ?.sections.Contact?.variants.RepairIQContact1 ?? {
      badge: "",
      headingLine1: "",
      headingLine2Prefix: "",
      headingHighlight: "",
      description: "",
      infoCards: [],
      form: {
        headerTitle: "",
        nameLabel: "",
        phoneLabel: "",
        emailLabel: "",
        dateLabel: "",
        deviceTypeLabel: "",
        deviceTypes: [],
        serviceTypeLabel: "",
        serviceTypes: [],
        messageLabel: "",
        messagePlaceholder: "",
        submitAriaLabel: "",
        successMessage: "",
      },
    };

  const [isVisible, setIsVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formValues, setFormValues] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    deviceType: "",
    serviceType: "",
    message: "",
  });

  const sectionRef = useRef<HTMLElement | null>(null);
  const dateInputRef = useRef<HTMLInputElement | null>(null);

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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setFormValues({
      name: "",
      phone: "",
      email: "",
      date: "",
      deviceType: "",
      serviceType: "",
      message: "",
    });
  };

  const delay = (ms: number) => ({
    transitionDelay: isVisible ? `${ms}ms` : "0ms",
  });

  const fade = `transition-[opacity,transform] duration-700 ${EASE} motion-reduce:transition-none`;

  const shown = (offset: string) =>
    isVisible ? "opacity-100 translate-y-0" : `opacity-0 ${offset}`;

  const fieldReveal = (n: number) => ({
    style: delay(520 + n * 70),
    className: `group ${fade} ${shown("translate-y-3")}`,
  });

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-[#f9fafb] text-[#181a1f] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto py-18 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
          <div className="lg:col-span-5">
            <div
              style={delay(0)}
              className={`flex items-center gap-3 mb-3 sm:mb-4 ${fade} ${shown("translate-y-4")}`}
            >
              <span
                style={delay(200)}
                className={`h-[2.5px] bg-[#da2838] rounded-full inline-block transition-[width] duration-1000 ${EASE} motion-reduce:transition-none ${
                  isVisible ? "w-7" : "w-0"
                }`}
              />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#212529]">
                {contact.badge}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#181a1f] leading-[1.15]">
              <span
                style={delay(90)}
                className={`block ${fade} ${shown("translate-y-5")}`}
              >
                {contact.headingLine1}
              </span>
              <span
                style={delay(180)}
                className={`block ${fade} ${shown("translate-y-5")}`}
              >
                <span>{contact.headingLine2Prefix}</span>
                <span className="text-[#da2838]">{contact.headingHighlight}</span>
              </span>
            </h2>

            <p
              style={delay(270)}
              className={`mt-4 sm:mt-5 text-sm sm:text-[15px] text-[#525a62] leading-relaxed font-normal ${fade} ${shown(
                "translate-y-4"
              )}`}
            >
              {contact.description}
            </p>

            <div className="mt-8 space-y-4">
              {contact.infoCards.map((card, cardIdx) => (
                <div
                  key={card.id}
                  style={delay(380 + cardIdx * 120)}
                  className={`transition-[opacity,transform] duration-[900ms] ${EASE} motion-reduce:transition-none ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                >
                  <div
                    className={`group bg-white rounded-2xl border border-gray-200/80 hover:border-[#da2838]/20 p-3.5 sm:p-4 flex items-center gap-4 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-[transform,box-shadow,border-color] duration-500 ${EASE} motion-reduce:transition-none`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl bg-[#da2838] group-hover:bg-[#c52231] text-white flex items-center justify-center shrink-0 transition-colors duration-300`}
                    >
                      <span
                        className={`inline-flex transition-transform duration-500 ${EASE} motion-reduce:transition-none group-hover:scale-110 ${
                          card.icon === "phone" ? "group-hover:-rotate-12" : ""
                        }`}
                      >
                        {card.icon === "phone" ? (
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-5 h-5"
                          >
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                          </svg>
                        ) : card.icon === "email" ? (
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-5 h-5"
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
                            className="w-5 h-5"
                          >
                            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                            <circle cx="12" cy="10" r="3" />
                          </svg>
                        )}
                      </span>
                    </div>

                    <div
                      style={delay(520 + cardIdx * 120)}
                      className={`w-[1px] bg-gray-200 shrink-0 origin-center transition-transform duration-700 ${EASE} motion-reduce:transition-none h-9 ${
                        isVisible ? "scale-y-100" : "scale-y-0"
                      }`}
                    />

                    <div className="min-w-0">
                      <h3 className="font-bold text-[#181a1f] text-[15px] sm:text-base leading-snug">
                        {card.title}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] text-[#525a62]">
                        {card.items.map((item, idx) => (
                          <span key={item.label} className="inline-flex items-center gap-2.5">
                            <a
                              href={item.href}
                              target={item.href.startsWith("http") ? "_blank" : undefined}
                              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                              className="hover:text-[#da2838] transition-colors duration-300"
                            >
                              {item.label}
                            </a>
                            {idx < card.items.length - 1 && (
                              <span className="text-gray-300">|</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              style={delay(240)}
              className={`bg-white rounded-2xl sm:rounded-3xl shadow-[0_14px_45px_-12px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden transition-[opacity,transform] duration-[900ms] ${EASE} motion-reduce:transition-none ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="relative bg-[#1c2126] px-6 sm:px-7 py-4 flex items-center justify-between">
                <div className="flex items-center">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-6 text-white shrink-0"
                  >
                    <rect width="12" height="18" x="6" y="3" rx="2" />
                    <path d="M12 17h.01" />
                    <path d="m10 9 4 4" />
                    <path d="m14 9-1.5 1.5" />
                  </svg>
                  <span
                    style={delay(480)}
                    className={`w-[1.5px] h-5 bg-[#da2838] mx-3.5 shrink-0 origin-center transition-transform duration-700 ${EASE} motion-reduce:transition-none ${
                      isVisible ? "scale-y-100" : "scale-y-0"
                    }`}
                  />
                  <h3
                    style={delay(420)}
                    className={`text-white font-bold text-base sm:text-lg tracking-tight ${fade} ${
                      isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
                    }`}
                  >
                    {contact.form.headerTitle}
                  </h3>
                </div>

                <button
                  type="submit"
                  aria-label={contact.form.submitAriaLabel}
                  className={`absolute right-0 top-0 bottom-0 w-24 sm:w-28 bg-[#da2838] hover:bg-[#c52231] text-white flex items-center justify-end pr-6 sm:pr-7 transition-colors duration-300 cursor-pointer group focus:outline-none focus-visible:bg-[#c52231]`}
                  style={{ clipPath: "polygon(32% 0, 100% 0, 100% 100%, 0 100%)" }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className={`w-5 h-5 transition-transform duration-500 ${EASE} motion-reduce:transition-none group-hover:translate-x-1 group-hover:-translate-y-1 group-active:scale-90`}
                  >
                    <path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z" />
                  </svg>
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div
                  aria-live="polite"
                  className={`grid transition-[grid-template-rows,opacity,margin] duration-700 ${EASE} motion-reduce:transition-none ${
                    submitted
                      ? "grid-rows-[1fr] opacity-100 mb-4 sm:mb-5"
                      : "grid-rows-[0fr] opacity-0 mb-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    {submitted && (
                      <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm text-emerald-800 font-medium">
                        {contact.form.successMessage}
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div style={fieldReveal(0).style} className={fieldReveal(0).className}>
                      <label htmlFor="contact-name" className={labelClass}>
                        {contact.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formValues.name}
                        onChange={(e) =>
                          setFormValues({ ...formValues, name: e.target.value })
                        }
                        className={fieldClass}
                      />
                    </div>

                    <div style={fieldReveal(1).style} className={fieldReveal(1).className}>
                      <label htmlFor="contact-phone" className={labelClass}>
                        {contact.form.phoneLabel}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={formValues.phone}
                        onChange={(e) =>
                          setFormValues({ ...formValues, phone: e.target.value })
                        }
                        className={fieldClass}
                      />
                    </div>

                    <div style={fieldReveal(2).style} className={fieldReveal(2).className}>
                      <label htmlFor="contact-email" className={labelClass}>
                        {contact.form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formValues.email}
                        onChange={(e) =>
                          setFormValues({ ...formValues, email: e.target.value })
                        }
                        className={fieldClass}
                      />
                    </div>

                    <div style={fieldReveal(3).style} className={fieldReveal(3).className}>
                      <label htmlFor="contact-date" className={labelClass}>
                        {contact.form.dateLabel}
                      </label>
                      <div className="relative">
                        <input
                          ref={dateInputRef}
                          id="contact-date"
                          type="date"
                          value={formValues.date}
                          onChange={(e) =>
                            setFormValues({ ...formValues, date: e.target.value })
                          }
                          className={`${fieldClass} pr-10 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer ${
                            formValues.date ? "text-[#181a1f]" : "text-transparent"
                          }`}
                        />
                        <button
                          type="button"
                          tabIndex={-1}
                          onClick={() => dateInputRef.current?.showPicker?.()}
                          className={`absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none transition-colors duration-300 group-focus-within:text-[#da2838]`}
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-4 h-4"
                          >
                            <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                            <line x1="16" x2="16" y1="2" y2="6" />
                            <line x1="8" x2="8" y1="2" y2="6" />
                            <line x1="3" x2="21" y1="10" y2="10" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    <div style={fieldReveal(4).style} className={fieldReveal(4).className}>
                      <label htmlFor="contact-device" className={labelClass}>
                        {contact.form.deviceTypeLabel}
                      </label>
                      <div className="relative">
                        <select
                          id="contact-device"
                          value={formValues.deviceType}
                          onChange={(e) =>
                            setFormValues({
                              ...formValues,
                              deviceType: e.target.value,
                            })
                          }
                          className={selectClass}
                        >
                          <option value="" disabled hidden />
                          {contact.form.deviceTypes.map((device) => (
                            <option key={device} value={device}>
                              {device}
                            </option>
                          ))}
                        </select>
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className={chevronClass}
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </div>
                    </div>

                    <div style={fieldReveal(5).style} className={fieldReveal(5).className}>
                      <label htmlFor="contact-service" className={labelClass}>
                        {contact.form.serviceTypeLabel}
                      </label>
                      <div className="relative">
                        <select
                          id="contact-service"
                          value={formValues.serviceType}
                          onChange={(e) =>
                            setFormValues({
                              ...formValues,
                              serviceType: e.target.value,
                            })
                          }
                          className={selectClass}
                        >
                          <option value="" disabled hidden />
                          {contact.form.serviceTypes.map((service) => (
                            <option key={service} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className={chevronClass}
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div style={fieldReveal(6).style} className={fieldReveal(6).className}>
                    <label htmlFor="contact-message" className={labelClass}>
                      {contact.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder={contact.form.messagePlaceholder}
                      value={formValues.message}
                      onChange={(e) =>
                        setFormValues({ ...formValues, message: e.target.value })
                      }
                      className={`w-full rounded-lg border border-gray-200 bg-white p-3.5 text-sm text-[#181a1f] placeholder:text-gray-400 outline-none hover:border-gray-300 focus:border-[#da2838] focus:ring-2 focus:ring-[#da2838]/15 transition-[border-color,box-shadow] duration-300 ${EASE} resize-y`}
                    />
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
