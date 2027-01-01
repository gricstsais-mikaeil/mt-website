"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import ConnectionVisual from "./ConnectionVisual";
import ConnectionJourney from "./ConnectionJourney";
import SoftLiquidAtmosphere from "./SoftLiquidAtmosphere";
import PersianDateField from "./PersianDateField";
import { cleanServiceAnswers, formatIranianMobileInput, formatRialAmountInput, isValidEmail, normalizeDigits, normalizeIranianMobile, parseRialAmount } from "../../data/iranian-input";
import {
  getCategoryById,
  getServicesByCategory,
  searchServices,
  serviceCategories,
  services,
} from "../../data/service-catalog";
import type { BudgetMode, OrderDraft, OrderType } from "../../data/order-model";

const quickSearches = ["طراحی سایت", "تولید محتوا", "مشاوره کسب‌وکار"];




function CategoryIcon({ categoryId }: { categoryId: string }) {
  const props = {
    viewBox: "0 0 24 24",
    width: 23,
    height: 23,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.65,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
    focusable: "false" as const,
  };

  switch (categoryId) {
    case "business":
      return (
        <svg {...props}>
          <rect x="3.5" y="7.5" width="17" height="13" rx="2" />
          <path d="M8 7.5V5.8A1.8 1.8 0 0 1 9.8 4h4.4A1.8 1.8 0 0 1 16 5.8v1.7" />
          <path d="M3.5 12.5h17M10 12.5v2h4v-2" />
        </svg>
      );

    case "technology":
      return (
        <svg {...props}>
          <rect x="3" y="3.5" width="18" height="13.5" rx="2" />
          <path d="M8 21h8M12 17v4M9 8.5 6.5 10.8 9 13M15 8.5l2.5 2.3-2.5 2.2" />
        </svg>
      );

    case "creative":
      return (
        <svg {...props}>
          <path d="m14.5 4 5.5 5.5L9 20.5l-5 1 1-5L16 5.5" />
          <path d="m12.5 6 5.5 5.5M4 16.5l3.5 3.5M16.5 3.5l2-2 4 4-2 2" />
        </svg>
      );

    case "translation":
      return (
        <svg {...props}>
          <path d="m3.5 19 5-14 5 14M5.5 13.5h6" />
          <path d="M14.5 8h6M17.5 5v3M14.5 12c1.2 2.4 3.1 4.2 6 5.5M20.5 12c-1.1 2.4-3 4.2-6 5.5" />
        </svg>
      );

    case "education":
      return (
        <svg {...props}>
          <path d="M3 5.5c3.4-1.4 6.4-.9 9 1.2v14c-2.6-2.1-5.6-2.6-9-1.2z" />
          <path d="M21 5.5c-3.4-1.4-6.4-.9-9 1.2v14c2.6-2.1 5.6-2.6 9-1.2z" />
          <path d="M6 9h3M6 12h3M15 9h3M15 12h3" />
        </svg>
      );

    case "home":
      return (
        <svg {...props}>
          <path d="m3 11 9-7.5L21 11" />
          <path d="M5.5 10v10h13V10M9.5 20v-6h5v6" />
        </svg>
      );

    case "events":
      return (
        <svg {...props}>
          <rect x="3.5" y="5.5" width="17" height="15" rx="2" />
          <path d="M7.5 3v5M16.5 3v5M3.5 10h17M8 14h2M14 14h2M8 17h2" />
        </svg>
      );

    case "professional":
      return (
        <svg {...props}>
          <rect x="5" y="4.5" width="14" height="17" rx="2" />
          <path d="M9 4.5V3h6v1.5M8.5 10h7M8.5 14h3M14 14l1.5 1.5L18 13" />
        </svg>
      );

    case "custom":
      return (
        <svg {...props}>
          <path d="m15 3 1.7 5.3L22 10l-5.3 1.7L15 17l-1.7-5.3L8 10l5.3-1.7z" />
          <path d="m5 14 .9 2.8L9 18l-3.1 1.2L5 22l-.9-2.8L1 18l3.1-1.2z" />
          <path d="m19 16 .6 1.8 1.9.7-1.9.6L19 21l-.6-1.9-1.9-.6 1.9-.7z" />
        </svg>
      );

    default:
      return (
        <svg {...props}>
          <path d="M12 3v18M3 12h18" />
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
  }
}

/* MT CUSTOM REQUEST SIGNATURE V1 */

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {diagonal ? (
        <>
          <path d="M7 17 17 7" />
          <path d="M7 7h10v10" />
        </>
      ) : (
        <>
          <path d="M19 12H5" />
          <path d="m12 19-7-7 7-7" />
        </>
      )}
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="21"
      height="21"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  );
}

export default function MarketplaceHome() {

  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [megaMenuCategoryId, setMegaMenuCategoryId] = useState<string>(serviceCategories[0]?.id ?? "");
  const [partnerInfoOpen, setPartnerInfoOpen] = useState(false);

  const [requestServiceId, setRequestServiceId] = useState<string | null>(null);
  const [customRequestOpen, setCustomRequestOpen] = useState(false);
  const [customRequestCategoryId, setCustomRequestCategoryId] = useState("");
  const [customRequestServiceId, setCustomRequestServiceId] = useState("");
  const [customRequestServiceTitle, setCustomRequestServiceTitle] = useState("");
  const [customRequestError, setCustomRequestError] = useState("");
  const [requestDateError, setRequestDateError] = useState("");
  const [requestName, setRequestName] = useState("");
  const [requestPhone, setRequestPhone] = useState("");
  const [requestEmail, setRequestEmail] = useState("");
  const [requestPhoneError, setRequestPhoneError] = useState("");
  const [requestEmailError, setRequestEmailError] = useState("");
  const [requestBudgetError, setRequestBudgetError] = useState("");
  const [requestDescription, setRequestDescription] = useState("");
  const [requestFieldValues, setRequestFieldValues] = useState<Record<string, string | boolean>>({});
  const [orderType, setOrderType] = useState<OrderType>("service_project");
  const [budgetMode, setBudgetMode] = useState<BudgetMode>("quote");
  const [budgetAmount, setBudgetAmount] = useState("");
  const [deadline, setDeadline] = useState("");
  const [timelineFlexible, setTimelineFlexible] = useState(true);
  const [submittedOrderDraft, setSubmittedOrderDraft] = useState<OrderDraft | null>(null);
  const [requestSubmitted, setRequestSubmitted] = useState(false);

  const selectedRequestService = services.find(
    (service) => service.id === requestServiceId && service.active
  );

  const selectedRequestCategory = selectedRequestService
    ? getCategoryById(selectedRequestService.categoryId)
    : undefined;

  const customRequestCategory = serviceCategories.find(
    (category) => category.id === customRequestCategoryId
  );
  const customRequestServiceOptions = customRequestCategoryId
    ? getServicesByCategory(customRequestCategoryId).filter((service) => service.active)
    : [];
  const customRequestSelectedService =
    customRequestServiceId && customRequestServiceId !== "__other__"
      ? services.find((service) => service.id === customRequestServiceId && service.active)
      : undefined;
  const activeRequestService = customRequestOpen
    ? customRequestSelectedService
    : selectedRequestService;
  const activeRequestCategory = customRequestOpen
    ? customRequestCategory ?? (customRequestSelectedService ? getCategoryById(customRequestSelectedService.categoryId) : undefined)
    : selectedRequestCategory;

  const isRequestOpen = Boolean(requestServiceId || customRequestOpen);

  const megaMenuCategory =
    serviceCategories.find((category) => category.id === megaMenuCategoryId) ??
    serviceCategories[0];

  const megaMenuServices = useMemo(
    () => megaMenuCategory ? getServicesByCategory(megaMenuCategory.id) : [],
    [megaMenuCategory]
  );

  const discoveryServices = useMemo(() => {
    if (query.trim()) return searchServices(query);
    if (activeCategory) return getServicesByCategory(activeCategory);
    return [];
  }, [query, activeCategory]);

  useEffect(() => {
    if (!isRequestOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setRequestServiceId(null);
        setCustomRequestOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isRequestOpen]);


  useEffect(() => {
    if (!megaMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMegaMenuOpen(false);
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && !target.closest(".mt-nav")) {
        setMegaMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [megaMenuOpen]);

  const resetFilters = () => {
    setQuery("");
    setActiveCategory(null);
  };

  const resetOrderDraft = () => {
    setCustomRequestCategoryId("");
    setCustomRequestServiceId("");
    setCustomRequestServiceTitle("");
    setCustomRequestError("");
    setRequestDateError("");
    setRequestEmail("");
    setRequestPhoneError("");
    setRequestEmailError("");
    setRequestBudgetError("");
    setOrderType("service_project");
    setBudgetMode("quote");
    setBudgetAmount("");
    setDeadline("");
    setTimelineFlexible(true);
    setSubmittedOrderDraft(null);
  };

  const openRequest = (serviceId: string) => {
    setRequestServiceId(serviceId);
    setCustomRequestOpen(false);
    setRequestSubmitted(false);
    resetOrderDraft();
    setRequestName("");
    setRequestPhone("");
    setRequestDescription("");
    setRequestFieldValues({});
  };

  const openCustomRequest = () => {
    setRequestServiceId(null);
    setCustomRequestOpen(true);
    setRequestSubmitted(false);
    resetOrderDraft();
    setRequestName("");
    setRequestPhone("");
    setRequestDescription("");
    setRequestFieldValues({});
  };

  const closeRequest = () => {
    setRequestServiceId(null);
    setCustomRequestOpen(false);
  };
  return (
    <main className="mt-site" id="top">
      <SoftLiquidAtmosphere />

      {/* Header */}
      <header className="mt-header">
        <nav className="mt-nav" aria-label="منوی اصلی">
          <a className="mt-brand" href="#top" aria-label="صفحه اصلی MT">
            <Image
              src="/mt-wolf-mark.svg"
              alt="MT"
              width={46}
              height={46}
              priority
            />
            <span className="mt-brand-text">
              <strong>MT.</strong>
              <small>MARKETPLACE</small>
            </span>
          </a>

          <div className={`mt-nav-links ${mobileMenuOpen ? "is-open" : ""} ${megaMenuOpen ? "is-mega-open" : ""}`}>
            <button
              type="button"
              className={"mt-nav-mega-trigger" + (megaMenuOpen ? " is-active" : "")}
              aria-expanded={megaMenuOpen}
              aria-controls="mt-mega-menu"
              onClick={() => {
                setMegaMenuOpen((open) => !open);
                setMobileMenuOpen(false);
              }}
            >
              خدمات و دسته‌ها
              <span className={"mt-nav-chevron" + (megaMenuOpen ? " is-open" : "")}>⌄</span>
            </button>
            <a href="#how-it-works" onClick={() => { setMobileMenuOpen(false); setMegaMenuOpen(false); }}>
              چطور کار می‌کنه؟
            </a>
            <a href="#providers" onClick={() => { setMobileMenuOpen(false); setMegaMenuOpen(false); }}>
              برای متخصص‌ها
            </a>
          </div>


          {/* MT MARKETPLACE MEGA MENU V1 */}
          <div
            id="mt-mega-menu"
            className={"mt-mega-menu" + (megaMenuOpen ? " is-open" : "")}
            aria-hidden={!megaMenuOpen}
          >
            <div className="mt-mega-topline">
              <div>
                <span>MT / SERVICE DIRECTORY</span>
                <strong>مسیر مناسب کارت رو پیدا کن</strong>
              </div>
              <div className="mt-mega-topline-actions">
                <span>{serviceCategories.length} دسته خدمات</span>
                <button type="button" onClick={() => setMegaMenuOpen(false)} aria-label="بستن منو">×</button>
              </div>
            </div>

            <div className="mt-mega-layout">
              <section className="mt-mega-categories">
                <div className="mt-mega-column-label">
                  <span>EXPLORE</span>
                  <strong>دسته‌های خدمات</strong>
                </div>

                <div className="mt-mega-category-list">
                  {serviceCategories.map((category) => (
                    <button
                      type="button"
                      key={category.id}
                      aria-pressed={megaMenuCategoryId === category.id}
                      className={"mt-mega-category-item" + (megaMenuCategoryId === category.id ? " is-selected" : "")}
                      onClick={() => setMegaMenuCategoryId(category.id)}
                    >
                      <span className="mt-mega-category-icon">
                        <CategoryIcon categoryId={category.id} />
                      </span>
                      <span className="mt-mega-category-copy">
                        <strong>{category.title}</strong>
                        <small>{getServicesByCategory(category.id).length} خدمت</small>
                      </span>
                      <span className="mt-mega-category-chevron">‹</span>
                    </button>
                  ))}
                </div>
              </section>

              <section className="mt-mega-services">
                <div className="mt-mega-column-label">
                  <span>AVAILABLE SERVICES</span>
                  <strong>{megaMenuCategory?.title ?? "خدمات MT"}</strong>
                  <p>{megaMenuCategory?.description ?? "خدمات موردنیازت رو انتخاب کن."}</p>
                </div>

                <div className="mt-mega-category-detail">
                  <div className="mt-mega-detail-heading">
                    <span>ABOUT THIS CATEGORY</span>
                    <strong>{megaMenuServices.length} خدمت فعال</strong>
                  </div>

                  <p>
                    {megaMenuCategory?.overview ?? "برای آشنایی بیشتر با خدمات این حوزه."}
                  </p>

                  <div className="mt-mega-topic-heading">
                    حوزه‌های مرتبط
                  </div>

                  <div className="mt-mega-topics">
                    {megaMenuCategory?.topics.map((topic) => (
                      <span key={topic}>{topic}</span>
                    ))}
                  </div>
                </div>

                <div className="mt-mega-service-list">
                  {megaMenuServices.length > 0 ? (
                    megaMenuServices.map((service, index) => (
                      <button
                        type="button"
                        className="mt-mega-service-item"
                        key={service.id}
                        onClick={() => {
                          openRequest(service.id);
                          setMegaMenuOpen(false);
                          setMobileMenuOpen(false);
                        }}
                      >
                        <span className="mt-mega-service-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="mt-mega-service-copy">
                          <strong>{service.title}</strong>
                          <small>{service.description}</small>
                          <div className="mt-mega-service-fields">
                            {service.fields
                              .filter((field) => field.id !== "delivery" && field.type !== "checkbox")
                              .slice(0, 2)
                              .map((field) => (
                                <span key={field.id}>{field.label}</span>
                              ))}
                          </div>
                        </span>
                        <span className="mt-mega-service-arrow">
                          <Arrow diagonal />
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="mt-mega-empty">
                      خدمات این دسته به‌زودی اضافه می‌شن.
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  className="mt-mega-view-all"
                  onClick={() => {
                    if (megaMenuCategory) {
                      setQuery("");
                      setActiveCategory(megaMenuCategory.id);
                    }
                    setMegaMenuOpen(false);
                    document.getElementById("discover")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                >
                  مشاهده تمام خدمات این دسته
                  <Arrow />
                </button>
              </section>

              <aside className="mt-mega-feature">
                <div className="mt-mega-feature-icon">
                  <CategoryIcon categoryId="custom" />
                </div>
                <span>YOUR IDEA / YOUR REQUEST</span>
                <h3>خدمتت توی فهرست نیست؟</h3>
                <p>نیازت رو توضیح بده و درخواست اختصاصی خودت رو ثبت کن.</p>
                <button
                  type="button"
                  onClick={() => {
                    openCustomRequest();
                    setMegaMenuOpen(false);
                    setMobileMenuOpen(false);
                  }}
                >
                  ثبت درخواست اختصاصی
                  <Arrow diagonal />
                </button>
                <div className="mt-mega-feature-foot">
                  <span>MT</span>
                  <span>BUILT AROUND YOUR NEEDS</span>
                </div>
              </aside>
            </div>
          </div>

          <a
            href="#discover"
            className="mt-nav-action"
            onClick={() => { setMobileMenuOpen(false); setMegaMenuOpen(false); }}
          >
            <span>بیا خدمات رو ببین</span>
            <Arrow diagonal />
          </a>

          <button
            type="button"
            className="mt-mobile-menu-button"
            aria-label={mobileMenuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={mobileMenuOpen}
            onClick={() => {
              setMobileMenuOpen((open) => !open);
              setMegaMenuOpen(false);
            }}
          >
            <span />
            <span />
          </button>
        </nav>
      </header>

      {/* Hero */}
      <section className="mt-hero">
        <div className="mt-hero-inner">
          <div className="mt-hero-copy">
            <div className="mt-eyebrow">
              <span className="mt-status-light" />
              <span>THE NEW WAY TO CONNECT</span>
              <span className="mt-eyebrow-divider" />
              <span>MT / 001</span>
            </div>

            <h1>
              یک نیاز
              <br />
              هزاران امکان
              <br />
              <span className="mt-headline-gradient">یک ارتباط درست</span>
            </h1>

            <p className="mt-hero-description">
              خدمات و متخصصان مناسب را در یک مسیر پیدا کن. گزینه‌ها را
              بشناس، مقایسه کن و ارتباطی متناسب با نیازت بساز.
            </p>

            <form
              className="mt-search"
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                document
                  .getElementById("discover")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span className="mt-search-icon">
                <SearchIcon />
              </span>

              <input
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveCategory(null);
                }}
                placeholder="چه خدمتی دنبالش هستی؟"
                aria-label="جست‌وجوی خدمات"
              />

              {query && (
                <button
                  className="mt-search-clear"
                  type="button"
                  onClick={resetFilters}
                  aria-label="پاک کردن جست‌وجو"
                >
                  ×
                </button>
              )}

              <button type="submit" className="mt-search-submit">
                <span>جست‌وجو</span>
                <Arrow />
              </button>
            </form>

            <div className="mt-search-suggestions">
              <span>شاید اینا رو بخوای</span>
              {quickSearches.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => {
                    setQuery(item);
                    setActiveCategory(null);
                    document
                      .getElementById("discover")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mt-hero-principles">
              <div>
                <span className="mt-principle-symbol">✳</span>
                <span>با خیال راحت انتخاب کن</span>
              </div>
              <span className="mt-principle-separator" />
              <div>
                <span className="mt-principle-symbol">⌁</span>
                <span>ارتباط مستقیم</span>
              </div>
            </div>
          </div>

          <div className="mt-hero-art">
            <div className="mt-art-label mt-art-label-top">
              <span>01</span>
              <span>CONNECTED BY DESIGN</span>
            </div>

            <ConnectionVisual />

            <div className="mt-art-label mt-art-label-bottom">
              <span>DISCOVER</span>
              <span className="mt-art-label-line" />
              <span>CONNECT</span>
              <span className="mt-art-label-line" />
              <span>GROW</span>
            </div>
          </div>
        </div>

        <div className="mt-hero-edge">
          <span>DESIGNED FOR BETTER CONNECTIONS</span>
          <span className="mt-edge-indicator">
            <span />
          </span>
          <span>SCROLL TO EXPLORE</span>
        </div>
      </section>


      {/* Dynamic service discovery */}
      <section className="mt-section mt-discovery" id="discover">
        <div className="mt-section-heading">
          <div>
            <span className="mt-section-overline">DISCOVER YOUR OPTIONS</span>
            <h2>
              هر کاری که
              <br />
              <span className="mt-headline-gradient">نیاز داری پیدا کن</span>
            </h2>
            <p>
              از میان دسته‌های متنوع خدمات جست‌وجو کن یا درخواست اختصاصی خودت رو ثبت کن.
            </p>
          </div>

          <div className="mt-heading-aside">
            <span>01</span>
            <span>EXPLORE THE MARKETPLACE</span>
          </div>
        </div>

        <div className="mt-discovery-controls">
          <div className="mt-filter-status">
            <span className="mt-status-light" />
            <span>
              {query.trim()
                ? discoveryServices.length + " خدمت پیدا شد"
                : activeCategory
                  ? discoveryServices.length + " خدمت در این دسته"
                  : serviceCategories.length + " دسته برای کشف"}
            </span>
          </div>

          {(query || activeCategory) && (
            <button type="button" onClick={resetFilters}>
              بازگشت به همه دسته‌ها <span>×</span>
            </button>
          )}
        </div>

        {activeCategory && !query.trim() && (
          <div className="mt-discovery-category-heading">
            <button
              type="button"
              onClick={() => setActiveCategory(null)}
            >
              <Arrow />
              همه دسته‌ها
            </button>
            <span>
              {serviceCategories.find((item) => item.id === activeCategory)?.title}
            </span>
          </div>
        )}

        {!query.trim() && !activeCategory && (
          <div className="mt-category-grid">
            {serviceCategories.map((category, index) => {
              const count = getServicesByCategory(category.id).length;

              return (
                <button
                  type="button"
                  key={category.id}
                  className={"mt-category-card mt-category-" + category.color}
                  onClick={() => setActiveCategory(category.id)}
                >
                  <div className="mt-category-card-top">
                    <span className="mt-category-glyph"><CategoryIcon categoryId={category.id} /></span>
                    <span className="mt-category-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="mt-category-card-bottom">
                    <h3>{category.title}</h3>
                    <p>{category.description}</p>
                    <span className="mt-category-explore">
                      <span>{count} خدمت ثبت‌شده · مشاهده خدمات</span>
                      <Arrow diagonal />
                    </span>
                  </div>
                </button>
              );
            })}

            <button
              type="button"
              className="mt-category-card mt-custom-request-card"
              onClick={openCustomRequest}
            >
              <div className="mt-category-card-top">
                <span className="mt-category-glyph"><CategoryIcon categoryId="custom" /></span>
                <span className="mt-category-index">MT / OPEN</span>
              </div>
              <div className="mt-category-card-bottom">
                <h3>خدمت من توی فهرست نیست</h3>
                <p>نیازت رو توضیح بده تا درخواست اختصاصی ثبت کنی.</p>
                <span className="mt-category-explore">
                  ثبت درخواست اختصاصی
                  <Arrow diagonal />
                </span>
              </div>
            </button>
          </div>
        )}

        {(query.trim() || activeCategory) && (
          <div className="mt-category-grid mt-service-grid">
            {discoveryServices.map((service, index) => {
              const category = getCategoryById(service.categoryId);

              return (
                <button
                  type="button"
                  key={service.id}
                  className={
                    "mt-category-card mt-service-card mt-category-" +
                    (category?.color ?? "violet")
                  }
                  onClick={() => openRequest(service.id)}
                >
                  <div className="mt-category-card-top">
                    <span className="mt-category-glyph">
                      {category?.icon ?? "◇"}
                    </span>
                    <span className="mt-category-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="mt-category-card-bottom">
                    <small>{category?.title ?? "خدمات MT"}</small>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <span className="mt-category-explore">
                      انتخاب این خدمت
                      <Arrow diagonal />
                    </span>
                  </div>
                </button>
              );
            })}

            <button
              type="button"
              className="mt-category-card mt-custom-request-card"
              onClick={openCustomRequest}
            >
              <div className="mt-category-card-top">
                <span className="mt-category-glyph">＋</span>
                <span className="mt-category-index">CUSTOM</span>
              </div>
              <div className="mt-category-card-bottom">
                <h3>خدمت دیگری مدنظرت هست؟</h3>
                <p>درخواستت رو مستقل از فهرست خدمات ثبت کن.</p>
                <span className="mt-category-explore">
                  درخواست اختصاصی
                  <Arrow diagonal />
                </span>
              </div>
            </button>
          </div>
        )}

        {query.trim() && discoveryServices.length === 0 && (
          <div className="mt-no-results">
            <span className="mt-no-results-symbol">
              <SearchIcon />
            </span>
            <h3>خدمتی با این عبارت پیدا نشد.</h3>
            <p>می‌تونی درخواست اختصاصی خودت رو ثبت کنی.</p>
            <button type="button" onClick={openCustomRequest}>
              ثبت درخواست اختصاصی
            </button>
          </div>
        )}

        <div className="mt-discovery-footnote">
          <span>MT / DISCOVERY</span>
          <p>
            کاتالوگ خدمات MT قابل گسترشه و درخواست‌های خارج از فهرست هم پذیرفته می‌شن.
          </p>
        </div>
      </section>



      {/* How it works */}
      <section className="mt-section mt-how" id="how-it-works">
        <div className="mt-section-heading">
          <div>
            <span className="mt-section-overline">HOW MT WORKS</span>
            <h2>
              از نیازت شروع کن
              <br />
              <span className="mt-headline-gradient">مسیر روشن‌تری بساز</span>
            </h2>
            <p>
              سه مرحله برای رسیدن از یک نیاز مشخص به یک ارتباط درست؛
              شفاف، مرحله‌به‌مرحله و بدون پیچیدگی.
            </p>
          </div>

          <div className="mt-heading-aside">
            <span>02</span>
            <span>THE JOURNEY</span>
          </div>
        </div>

        <ConnectionJourney />
      </section>

      {/* Provider network */}
      <section className="mt-section mt-provider-section" id="providers">
        <div className="mt-provider-orb" aria-hidden="true" />

        <div className="mt-provider-content">
          <span className="mt-section-overline">FOR SERVICE PROVIDERS</span>

          <h2>
            تخصصت رو به
            <br />
            <span className="mt-headline-gradient">فرصت‌های تازه وصل کن.</span>
          </h2>

          <p>
            اگر کسب‌وکار یا تخصصی برای ارائه داری، MT در حال ساخت شبکه‌ای
            برای ارتباط بهتر میان متخصصان و مشتریان است.
          </p>

          <button
            type="button"
            className="mt-provider-button"
            aria-expanded={partnerInfoOpen}
            onClick={() => setPartnerInfoOpen((open) => !open)}
          >
            <span>
              {partnerInfoOpen ? "بستن توضیحات" : "همکاری با MT چطوریه؟"}
            </span>
            <Arrow diagonal />
          </button>

          {partnerInfoOpen && (
            <div className="mt-provider-details">
              <span className="mt-provider-details-indicator" />
              <div>
                <strong>داریم شبکه متخصص‌های MT رو شکل می‌دیم.</strong>
                <p>
                  در این مرحله، ساختار همکاری، شرایط حضور و فرایند بررسی
                  ارائه‌دهندگان را آماده می‌کنیم. هنوز ثبت‌نام عمومی
                  ارائه‌دهندگان فعال نشده است.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-provider-art" aria-hidden="true">
          <div className="mt-provider-field" />

          <svg
            className="mt-provider-diagram"
            viewBox="0 0 520 520"
            preserveAspectRatio="xMidYMid meet"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient
                id="mt-provider-silver"
                x1="75"
                y1="85"
                x2="445"
                y2="430"
              >
                <stop stopColor="#F4F4FF" stopOpacity=".85" />
                <stop offset=".35" stopColor="#A99AFF" stopOpacity=".7" />
                <stop offset=".68" stopColor="#70DCE8" stopOpacity=".65" />
                <stop offset="1" stopColor="#D8DDF5" stopOpacity=".3" />
              </linearGradient>

              <linearGradient
                id="mt-provider-ice"
                x1="85"
                y1="420"
                x2="430"
                y2="95"
              >
                <stop stopColor="#71DCE8" stopOpacity=".1" />
                <stop offset=".5" stopColor="#AFA1FF" stopOpacity=".9" />
                <stop offset="1" stopColor="#E7F5FF" stopOpacity=".35" />
              </linearGradient>

              <radialGradient id="mt-provider-node">
                <stop stopColor="#FFFFFF" />
                <stop offset=".24" stopColor="#B9F5F5" />
                <stop offset="1" stopColor="#8B7EF0" stopOpacity="0" />
              </radialGradient>

              <filter
                id="mt-provider-glow"
                x="-100%"
                y="-100%"
                width="300%"
                height="300%"
              >
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Architectural crystal contours — 48 equal intervals */}
            <path
              className="mt-provider-contour mt-provider-contour-outer"
              d="M250 34 L392 75 L475 216 L425 358 L310 470 L151 431 L48 293 L83 142 Z"
              pathLength={100}
              stroke="url(#mt-provider-silver)"
              strokeOpacity=".6"
              strokeWidth="1.15"
              strokeDasharray="0.55 1.533333"
              strokeLinecap="round"
            />

            <path
              className="mt-provider-contour mt-provider-contour-inner"
              d="M245 91 L359 117 L420 229 L370 348 L268 421 L153 368 L102 263 L153 155 Z"
              pathLength={100}
              stroke="url(#mt-provider-ice)"
              strokeOpacity=".62"
              strokeWidth="1"
              strokeDasharray="0.55 1.533333"
              strokeLinecap="round"
            />

            {/* Faceted architectural construction */}
            <g
              className="mt-provider-facets"
              stroke="url(#mt-provider-silver)"
              strokeOpacity=".35"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M250 34 L260 250 L151 431" />
              <path d="M392 75 L260 250 L425 358" />
              <path d="M475 216 L359 245 L425 358" />
              <path d="M83 142 L188 196 L48 293" />
              <path d="M188 196 L260 250 L359 245" />
              <path d="M188 196 L153 368 L260 250" />
              <path d="M359 245 L370 348 L260 250" />
            </g>

            {/* Precision-cut inner surfaces */}
            <g
              stroke="#E4EAFF"
              strokeOpacity=".2"
              strokeWidth="1"
              strokeLinecap="round"
            >
              <path d="M213 107 L359 144 L337 391 L181 355 Z" />
              <path d="M213 107 L260 247 L181 355" />
              <path d="M359 144 L260 247 L337 391" />
              <path d="M260 247 L337 391" strokeOpacity=".12" />
            </g>

            {/* Angular optical reference marks */}
            <g stroke="url(#mt-provider-silver)" strokeWidth="1.2">
              <path d="M78 242 L85 233 L92 242 L85 251 Z" />
              <path d="M429 190 L437 181 L445 190 L437 199 Z" />
              <path d="M381 405 L389 396 L397 405 L389 414 Z" />
            </g>

            <g fill="#E8FAFF">
              <path d="M82 242 L85 239 L88 242 L85 245 Z" />
              <path d="M434 190 L437 187 L440 190 L437 193 Z" />
              <path d="M386 405 L389 402 L392 405 L389 408 Z" />
            </g>

            {/* Technical alignment marks */}
            <g stroke="#D8DDF5" strokeOpacity=".38" strokeWidth="1">
              <path d="M250 25V43 M250 477V495" />
              <path d="M38 293H56 M464 216H482" />
              <path d="M95 95L108 108 M412 412L425 425" />
            </g>
          </svg>

          <div className="mt-provider-core">
            <span className="mt-provider-core-sheen" />
            <span className="mt-provider-core-edge" />
            <Image
              src="/mt-wolf-mark.svg"
              alt=""
              width={140}
              height={140}
              className="mt-provider-monogram"
            />
          </div>

          <span className="mt-provider-signal mt-provider-signal-one">
            <i />
          </span>
          <span className="mt-provider-signal mt-provider-signal-two">
            <i />
          </span>
          <span className="mt-provider-signal mt-provider-signal-three">
            <i />
          </span>

          <div className="mt-provider-annotation mt-provider-annotation-top">
            <span>MT / MATERIAL STUDY</span>
            <i />
          </div>

          <div className="mt-provider-annotation mt-provider-annotation-bottom">
            <span>PARTNER ECOSYSTEM</span>
            <span>SPECIMEN / 001</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-footer">
        <a href="#top" className="mt-brand" aria-label="بازگشت به بالای صفحه">
          <Image
            src="/mt-wolf-mark.svg"
            alt="MT"
            width={40}
            height={40}
          />
          <span className="mt-brand-text">
            <strong>MT.</strong>
            <small>MARKETPLACE</small>
          </span>
        </a>

        <div className="mt-footer-message">
          <strong>Better Connections.</strong>
          <span>Better Opportunities.</span>
        </div>

        <a href="#top" className="mt-back-top">
          بازگشت به بالا <Arrow diagonal />
        </a>

        <div className="mt-footer-bottom">
          <span>© {new Date().getFullYear()} MT Marketplace</span>
          <span>BUILT AROUND BETTER CONNECTIONS</span>
        </div>
      </footer>


      {/* Dynamic request modal */}
      {isRequestOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="mt-request-overlay"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeRequest();
            }}
          >
            <section
              className="mt-request-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="mt-request-title"
              aria-describedby="mt-request-description"
            >
              <button
                type="button"
                className="mt-request-close"
                aria-label="بستن پنجره"
                onClick={closeRequest}
              >
                ×
              </button>

              <div className="mt-request-topline">
                <span>MT / SERVICE REQUEST</span>
                <span>{selectedRequestService ? "SERVICE" : "CUSTOM"}</span>
              </div>

              <div className="mt-request-heading">
                <span>NEW REQUEST / 001</span>
                <h2 id="mt-request-title">
                  {selectedRequestService
                    ? "درخواست " + selectedRequestService.title
                    : "درخواست اختصاصی خودت رو ثبت کن"}
                </h2>
                <p id="mt-request-description">
                  اطلاعات موردنیاز رو وارد کن تا درخواستت آماده بررسی بشه.
                </p>
              </div>

              <div className="mt-request-selected-category">
                <span className="mt-request-category-icon">
                  {activeRequestCategory?.icon ?? "＋"}
                </span>
                <div>
                  <small>
                    {activeRequestCategory?.title ?? "درخواست خارج از فهرست"}
                  </small>
                  <strong>
                    {customRequestOpen ? (customRequestSelectedService?.title ?? (customRequestServiceTitle.trim() || "خدمت اختصاصی")) : (selectedRequestService?.title ?? "خدمت اختصاصی")}
                  </strong>
                </div>
                <span className="mt-request-category-number">MT</span>
              </div>

              {customRequestOpen && !requestSubmitted && (
                <section className="mt-custom-request-builder" aria-label="تعریف درخواست اختصاصی">
                  <div className="mt-custom-request-step">
                    <span>01 / SERVICE AREA</span>
                    <strong>در چه حوزه‌ای کمک می‌خوای؟</strong>
                    <small>اول حوزه‌ی کلی درخواستت رو انتخاب کن.</small>
                  </div>
                  <div className="mt-custom-request-category-grid">
                    {serviceCategories.map((category) => (
                      <button
                        type="button"
                        key={category.id}
                        className={"mt-custom-request-option" + (customRequestCategoryId === category.id ? " is-selected" : "")}
                        aria-pressed={customRequestCategoryId === category.id}
                        onClick={() => {
                          setCustomRequestCategoryId(category.id);
                          setCustomRequestServiceId("");
                          setCustomRequestServiceTitle("");
                          setCustomRequestError("");
                          setRequestFieldValues({});
                        }}
                      >
                        <span className="mt-custom-request-option-icon">{category.icon}</span>
                        <span>{category.title}</span>
                      </button>
                    ))}
                  </div>

                  {customRequestCategoryId && (
                    <div className="mt-custom-request-services">
                      <div className="mt-custom-request-step">
                        <span>02 / SERVICE</span>
                        <strong>چه خدمتی نیاز داری؟</strong>
                        <small>یک خدمت از فهرست انتخاب کن یا عنوان خدمت دیگه‌ای بنویس.</small>
                      </div>
                      <div className="mt-custom-request-service-grid">
                        {customRequestServiceOptions.map((service) => (
                          <button
                            type="button"
                            key={service.id}
                            className={"mt-custom-request-service" + (customRequestServiceId === service.id ? " is-selected" : "")}
                            aria-pressed={customRequestServiceId === service.id}
                            onClick={() => {
                              setCustomRequestServiceId(service.id);
                              setCustomRequestServiceTitle("");
                              setCustomRequestError("");
                              setRequestFieldValues({});
                            }}
                          >
                            <strong>{service.title}</strong>
                            {service.description && <small>{service.description}</small>}
                          </button>
                        ))}
                        <button
                          type="button"
                          className={"mt-custom-request-service is-other" + (customRequestServiceId === "__other__" ? " is-selected" : "")}
                          aria-pressed={customRequestServiceId === "__other__"}
                          onClick={() => {
                            setCustomRequestServiceId("__other__");
                            setRequestFieldValues({});
                            setCustomRequestError("");
                          }}
                        >
                          <strong>خدمت دیگری در این حوزه</strong>
                          <small>عنوان شغل، وسیله یا موضوع موردنظرت رو خودت وارد کن.</small>
                        </button>
                      </div>
                      {customRequestServiceId === "__other__" && (
                        <label className="mt-request-field mt-custom-request-title-field">
                          <span>عنوان خدمت یا موضوع درخواست</span>
                          <input
                            type="text"
                            required
                            minLength={2}
                            value={customRequestServiceTitle}
                            onChange={(event) => {
                              setCustomRequestServiceTitle(event.target.value);
                              setCustomRequestError("");
                            }}
                            placeholder="مثلاً تعمیر دستگاه، طراحی بسته‌بندی یا استخدام متخصص..."
                          />
                        </label>
                      )}
                    </div>
                  )}
                  {customRequestError && <p className="mt-field-error" role="alert">{customRequestError}</p>}
                </section>
              )}

              {requestSubmitted ? (
                <div className="mt-request-result" role="status">
                  <span className="mt-request-result-icon">✓</span>
                  <strong>اطلاعات درخواست تکمیل شد.</strong>
                  <p>
                    پیش‌نویس سفارش آماده شده، اما هنوز به سرور ارسال یا ذخیره نشده.
                    مرحله بعد اتصال امن فرم به سیستم سفارش‌هاست.
                  </p>

                  {submittedOrderDraft && (
                    <div className="mt-order-summary">
                      <div>
                        <span>نوع سفارش</span>
                        <strong>
                          {submittedOrderDraft.orderType === "quick_task"
                            ? "تسک سریع"
                            : "پروژه خدماتی"}
                        </strong>
                      </div>

                      <div>
                        <span>بودجه</span>
                        <strong>
                          {submittedOrderDraft.budgetMode === "fixed"
                            ? (submittedOrderDraft.budgetAmount ?? 0).toLocaleString("fa-IR") + " ریال"
                            : "دریافت پیشنهاد قیمت"}
                        </strong>
                      </div>

                      <div>
                        <span>زمان‌بندی</span>
                        <strong>
                          {submittedOrderDraft.deadline
                            ? new Intl.DateTimeFormat("fa-IR-u-ca-persian", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${submittedOrderDraft.deadline}T12:00:00`))
                            : "منعطف"}
                        </strong>
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setRequestSubmitted(false)}
                  >
                    ویرایش اطلاعات
                  </button>
                </div>
              ) : (
                <form
                  className="mt-request-form"
                  onSubmit={(event) => {
                    event.preventDefault();
                    setRequestPhoneError("");
                    setRequestEmailError("");
                    setRequestBudgetError("");
                    setCustomRequestError("");
                    setRequestDateError("");

                    const normalizedName = requestName.trim().replace(/\s+/g, " ");
                    const normalizedPhone = normalizeIranianMobile(requestPhone);
                    const normalizedEmail = requestEmail.trim().toLowerCase();

                    if (!normalizedPhone) {
                      setRequestPhoneError("شماره موبایل ایران معتبر نیست. نمونه: ۰۹۱۲ ۳۴۵ ۶۷۸۹");
                      return;
                    }

                    if (normalizedEmail && !isValidEmail(normalizedEmail)) {
                      setRequestEmailError("ایمیل معتبر نیست؛ نمونه: name@example.com");
                      return;
                    }

                    if (customRequestOpen) {
                      if (!customRequestCategoryId) {
                        setCustomRequestError("ابتدا حوزه‌ی خدمت رو انتخاب کن.");
                        return;
                      }
                      if (!customRequestServiceId) {
                        setCustomRequestError("یک خدمت یا گزینه‌ی خدمت دیگر رو انتخاب کن.");
                        return;
                      }
                      if (customRequestServiceId === "__other__" && customRequestServiceTitle.trim().length < 2) {
                        setCustomRequestError("عنوان خدمت یا موضوع درخواست رو وارد کن.");
                        return;
                      }
                    }

                    const effectiveDeadline =
                      orderType === "quick_task" ? deadline : timelineFlexible ? "" : deadline;
                    if ((orderType === "quick_task" || !timelineFlexible) && !effectiveDeadline) {
                      setRequestDateError("لطفاً تاریخ شمسی موردنظر رو انتخاب کن.");
                      return;
                    }

                    const effectiveBudgetMode: BudgetMode =
                      orderType === "quick_task" ? "fixed" : budgetMode;
                    const parsedBudget =
                      effectiveBudgetMode === "fixed" ? parseRialAmount(budgetAmount) : null;

                    if (effectiveBudgetMode === "fixed" && parsedBudget === null) {
                      setRequestBudgetError("مبلغ معتبر و بزرگ‌تر از صفر به ریال وارد کن.");
                      return;
                    }

                    const draftTitle = customRequestOpen
                      ? customRequestServiceId === "__other__"
                        ? customRequestServiceTitle.trim()
                        : customRequestSelectedService?.title ?? "درخواست اختصاصی"
                      : selectedRequestService?.title ?? "درخواست اختصاصی";

                    const draft: OrderDraft = {
                      serviceId: customRequestOpen
                        ? customRequestSelectedService?.id ?? null
                        : requestServiceId,
                      categoryId: customRequestOpen
                        ? customRequestCategoryId || null
                        : selectedRequestService?.categoryId ?? null,
                      title: draftTitle,
                      orderType,
                      description: requestDescription.trim(),
                      contact: {
                        name: normalizedName,
                        phone: normalizedPhone,
                        ...(normalizedEmail ? { email: normalizedEmail } : {}),
                      },
                      serviceAnswers: cleanServiceAnswers(requestFieldValues),
                      budgetMode: effectiveBudgetMode,
                      budgetAmount: parsedBudget,
                      currency: "IRR",
                      deadline: effectiveDeadline || null,
                      timelineFlexible:
                        orderType === "quick_task" ? false : timelineFlexible,
                    };

                    setSubmittedOrderDraft(draft);
                    setRequestSubmitted(true);
                  }}
                >

                  {/* MT ORDER FLOW V1 */}
                  <section className="mt-order-config" aria-label="نوع سفارش و شرایط انجام">
                    <div className="mt-order-config-heading">
                      <span>ORDER TYPE</span>
                      <strong>چه نوع کاری مدنظرته؟</strong>
                      <p>نوع سفارش رو بر اساس اندازه و شیوه‌ی انجام کارت انتخاب کن.</p>
                    </div>

                    <div className="mt-order-type-grid">
                      <button
                        type="button"
                        className={"mt-order-type-card" + (orderType === "quick_task" ? " is-selected" : "")}
                        aria-pressed={orderType === "quick_task"}
                        onClick={() => {
                          setOrderType("quick_task");
                          setBudgetMode("fixed");
                          setTimelineFlexible(false);
                        }}
                      >
                        <span className="mt-order-type-icon">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="m13 2-9 12h7l-1 8 10-12h-7z" />
                          </svg>
                        </span>
                        <span className="mt-order-type-copy">
                          <strong>تسک سریع</strong>
                          <small>کار مشخص با بودجه و مهلت روشن</small>
                        </span>
                        <span className="mt-order-type-radio" />
                      </button>

                      <button
                        type="button"
                        className={"mt-order-type-card" + (orderType === "service_project" ? " is-selected" : "")}
                        aria-pressed={orderType === "service_project"}
                        onClick={() => {
                          setOrderType("service_project");
                          setBudgetMode("quote");
                          setTimelineFlexible(true);
                        }}
                      >
                        <span className="mt-order-type-icon">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <rect x="3" y="3" width="18" height="18" rx="3" />
                            <path d="M8 8h8M8 12h8M8 16h4M16 16h.01" />
                          </svg>
                        </span>
                        <span className="mt-order-type-copy">
                          <strong>پروژه خدماتی</strong>
                          <small>پروژه کامل با امکان دریافت پیشنهاد قیمت</small>
                        </span>
                        <span className="mt-order-type-radio" />
                      </button>
                    </div>

                    {orderType === "quick_task" ? (
                      <div className="mt-order-terms">
                        <div className="mt-order-terms-heading">
                          <strong>بودجه و مهلت تسک</strong>
                          <small>برای تسک سریع هر دو مورد لازمه.</small>
                        </div>

                        <div className="mt-order-terms-grid">
                          <label className="mt-request-field">
                            <span>بودجه / پاداش انجام (ریال)</span>
                            <input
                              type="text"
                              inputMode="numeric"
                              pattern="[0-9۰-۹٠-٩٬, ]+"
                              required
                              value={budgetAmount}
                              onChange={(event) => {
                                setBudgetAmount(formatRialAmountInput(event.target.value));
                                setRequestBudgetError("");
                              }}
                              placeholder="مثلاً ۵۰۰٬۰۰۰"
                              dir="ltr"
                            />
                            {requestBudgetError && <small className="mt-field-error" role="alert">{requestBudgetError}</small>}
                          </label>

                          <label className="mt-request-field">
                            <span>مهلت انجام تسک</span>
                            <PersianDateField value={deadline} onChange={(value) => { setDeadline(value); setRequestDateError(""); }} required />
                            {requestDateError && <small className="mt-field-error" role="alert">{requestDateError}</small>}
                          </label>
                        </div>

                        <p className="mt-order-terms-note">
                          مبلغ و مهلت در این مرحله فقط بخشی از پیش‌نویس سفارش هستن.
                        </p>
                      </div>
                    ) : (
                      <div className="mt-order-terms">
                        <div className="mt-order-terms-heading">
                          <strong>بودجه پروژه</strong>
                          <small>می‌تونی مبلغ مشخص کنی یا قیمت بگیری.</small>
                        </div>

                        <div className="mt-order-budget-options">
                          <button
                            type="button"
                            className={"mt-order-budget-choice" + (budgetMode === "fixed" ? " is-selected" : "")}
                            aria-pressed={budgetMode === "fixed"}
                            onClick={() => setBudgetMode("fixed")}
                          >
                            بودجه مشخص دارم
                          </button>

                          <button
                            type="button"
                            className={"mt-order-budget-choice" + (budgetMode === "quote" ? " is-selected" : "")}
                            aria-pressed={budgetMode === "quote"}
                            onClick={() => setBudgetMode("quote")}
                          >
                            پیشنهاد قیمت می‌خوام
                          </button>
                        </div>

                        {budgetMode === "fixed" && (
                          <label className="mt-request-field mt-order-budget-input">
                            <span>بودجه پیشنهادی (ریال)</span>
                            <input
                              type="text"
                              inputMode="numeric"
                              pattern="[0-9۰-۹٠-٩٬, ]+"
                              required
                              value={budgetAmount}
                              onChange={(event) => {
                                setBudgetAmount(formatRialAmountInput(event.target.value));
                                setRequestBudgetError("");
                              }}
                              placeholder="مثلاً ۵۰۰٬۰۰۰"
                              dir="ltr"
                            />
                            {requestBudgetError && <small className="mt-field-error" role="alert">{requestBudgetError}</small>}
                          </label>
                        )}

                        <div className="mt-order-timeline">
                          <label className="mt-order-flexible">
                            <input
                              type="checkbox"
                              checked={timelineFlexible}
                              onChange={(event) => setTimelineFlexible(event.target.checked)}
                            />
                            <span>برای زمان‌بندی پروژه انعطاف دارم</span>
                          </label>

                          {!timelineFlexible && (
                            <label className="mt-request-field">
                              <span>تاریخ مدنظر برای تحویل</span>
                              <PersianDateField value={deadline} onChange={(value) => { setDeadline(value); setRequestDateError(""); }} required />
                            {requestDateError && <small className="mt-field-error" role="alert">{requestDateError}</small>}
                            </label>
                          )}
                        </div>
                      </div>
                    )}
                  </section>

                  <div className="mt-request-fields">
                    <label className="mt-request-field">
                      <span>نام و نام خانوادگی</span>
                      <input
                        type="text"
                        required
                        minLength={3}
                        autoComplete="name"
                        autoFocus
                        value={requestName}
                        onChange={(event) => setRequestName(event.target.value)}
                        placeholder="نام شما..."
                      />
                    </label>

                    <label className="mt-request-field">
                      <span>شماره موبایل</span>
                      <input
                        className="mt-phone-input"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        value={requestPhone}
                        onChange={(event) => {
                          setRequestPhone(event.target.value);
                          setRequestPhoneError("");
                        }}
                        onBlur={(event) => setRequestPhone(formatIranianMobileInput(event.target.value))}
                        placeholder="۰۹۱۲ ۳۴۵ ۶۷۸۹"
                        dir="ltr"
                        aria-invalid={Boolean(requestPhoneError)}
                      />
                      {requestPhoneError && <small className="mt-field-error" role="alert">{requestPhoneError}</small>}
                    </label>

                    <label className="mt-request-field">
                      <span>ایمیل <small>(اختیاری)</small></span>
                      <input
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        value={requestEmail}
                        onChange={(event) => {
                          setRequestEmail(event.target.value);
                          setRequestEmailError("");
                        }}
                        placeholder="name@example.com"
                        dir="ltr"
                        aria-invalid={Boolean(requestEmailError)}
                      />
                      {requestEmailError && <small className="mt-field-error" role="alert">{requestEmailError}</small>}
                    </label>

                    {activeRequestService?.fields.map((field) => {
                      const value = requestFieldValues[field.id] ?? "";
                      const updateValue = (nextValue: string | boolean) =>
                        setRequestFieldValues((previous) => ({
                          ...previous,
                          [field.id]: nextValue,
                        }));

                      if (field.type === "date") {
                        return (
                          <label className="mt-request-field" key={field.id}>
                            <span>{field.label}</span>
                            <PersianDateField
                              value={String(value)}
                              onChange={updateValue}
                              required={field.required}
                            />
                            {field.helpText && <small>{field.helpText}</small>}
                          </label>
                        );
                      }

                      if (field.type === "checkbox") {
                        return (
                          <label
                            className="mt-request-field mt-request-field-wide mt-request-checkbox"
                            key={field.id}
                          >
                            <input
                              type="checkbox"
                              checked={Boolean(value)}
                              onChange={(event) => updateValue(event.target.checked)}
                              required={field.required}
                            />
                            <span>{field.label}</span>
                          </label>
                        );
                      }

                      if (field.type === "radio") {
                        return (
                          <fieldset
                            className="mt-request-field mt-request-field-wide mt-service-radio"
                            key={field.id}
                          >
                            <legend>{field.label}</legend>
                            <div>
                              {field.options?.map((option) => (
                                <label key={option.value}>
                                  <input
                                    type="radio"
                                    name={field.id}
                                    value={option.value}
                                    checked={value === option.value}
                                    onChange={() => updateValue(option.value)}
                                    required={field.required}
                                  />
                                  <span>{option.label}</span>
                                </label>
                              ))}
                            </div>
                          </fieldset>
                        );
                      }

                      if (field.type === "select") {
                        return (
                          <label className="mt-request-field" key={field.id}>
                            <span>{field.label}</span>
                            <select
                              value={String(value)}
                              required={field.required}
                              onChange={(event) => updateValue(event.target.value)}
                            >
                              <option value="">انتخاب کن...</option>
                              {field.options?.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                            {field.helpText && <small>{field.helpText}</small>}
                          </label>
                        );
                      }

                      if (field.type === "textarea") {
                        return (
                          <label
                            className="mt-request-field mt-request-field-wide"
                            key={field.id}
                          >
                            <span>{field.label}</span>
                            <textarea
                              rows={3}
                              required={field.required}
                              value={String(value)}
                              placeholder={field.placeholder}
                              onChange={(event) => updateValue(event.target.value)}
                            />
                            {field.helpText && <small>{field.helpText}</small>}
                          </label>
                        );
                      }

                      return (
                        <label className="mt-request-field" key={field.id}>
                          <span>{field.label}</span>
                          <input
                            type="text"
                            inputMode={field.type === "number" ? "numeric" : undefined}
                            required={field.required}
                            value={String(value)}
                            placeholder={field.placeholder}
                            onChange={(event) => updateValue(field.type === "number" ? normalizeDigits(event.target.value).replace(/\D/g, "") : event.target.value)}
                          />
                          {field.helpText && <small>{field.helpText}</small>}
                        </label>
                      );
                    })}

                    <label className="mt-request-field mt-request-field-wide">
                      <span>شرح کار و جزئیات درخواست</span>
                      <textarea
                        required
                        minLength={10}
                        rows={3}
                        value={requestDescription}
                        onChange={(event) => setRequestDescription(event.target.value)}
                        placeholder="جزئیات بیشتری از نیازت بنویس..."
                      />
                    </label>
                  </div>

                  <div className="mt-request-form-footer">
                    <p>اطلاعات درخواستت رو با دقت وارد کن.</p>
                    <button type="submit">
                      بررسی اطلاعات
                      <Arrow diagonal />
                    </button>
                  </div>
                </form>
              )}
            </section>
          </div>,
          document.body
        )}

    </main>
  );
}
