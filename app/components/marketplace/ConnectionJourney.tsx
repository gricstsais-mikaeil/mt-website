"use client";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin);

const steps = [
  { id: "discover", number: "01", label: "DISCOVER", title: "نیازت رو شفاف کن" },
  { id: "compare", number: "02", label: "REVIEW", title: "اطلاعات رو بررسی کن" },
  { id: "connect", number: "03", label: "CONNECT", title: "ارتباط رو شروع کن" },
] as const;

type JourneyStep = (typeof steps)[number]["id"];

export default function ConnectionJourney() {
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeStep, setActiveStep] = useState<JourneyStep>("discover");
  const goToStep = (step: JourneyStep) => {
    setActiveStep(step);

    const trigger = triggerRef.current;

    if (trigger) {
      const target = trigger.labelToScroll(step);

      console.log("[MT JOURNEY DEBUG]", {
        clickedStep: step,
        triggerFound: Boolean(trigger),
        currentScroll: window.scrollY,
        triggerStart: trigger.start,
        triggerEnd: trigger.end,
        targetScroll: target,
        maxScroll: ScrollTrigger.maxScroll(window),
      });

      if (!Number.isFinite(target)) return;

      gsap.killTweensOf(window);

      gsap.to(window, {
        duration: 1.15,
        scrollTo: {
          y: target,
          autoKill: true,
        },
        ease: "power2.inOut",
        overwrite: "auto",
      });

      return;
    }

    const targetCard = rootRef.current?.querySelector<HTMLElement>(
      `[data-mobile-step="${step}"]`
    );

    targetCard?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };
  useGSAP(
    () => {
      const root = rootRef.current;
      const frame = frameRef.current;

      if (!root || !frame) return;

      const media = gsap.matchMedia(root);

      /* Desktop: pinned, scrubbed narrative controlled by scroll progress. */
      media.add(
        "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
        () => {
          const progressFill = root.querySelector<HTMLElement>(
            ".mt-jv-progress-fill"
          );
          const routePath = root.querySelector<SVGPathElement>(
            ".mt-jv-route-path"
          );
          const orbit = root.querySelector<HTMLElement>(
            ".mt-jv-orbit"
          );
          const sweep = root.querySelector<HTMLElement>(
            ".mt-jv-sweep"
          );

          const timeline = gsap.timeline({
            scrollTrigger: {
              id: "mt-connection-journey-v2",
              trigger: root,
              start: "top top+=100",
              end: () =>
                `+=${Math.max(1500, Math.round(window.innerHeight * 1.9))}`,
              pin: frame,
              pinSpacing: true,
              scrub: 0.85,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const index = Math.min(
                  2,
                  Math.floor(self.progress * 3)
                );

                setActiveStep(steps[index].id);
              },
              onRefresh: (self) => {
                const index = Math.min(
                  2,
                  Math.floor(self.progress * 3)
                );

                setActiveStep(steps[index].id);
              },
            },
          });

          timeline
            .addLabel("discover", 0)
            .addLabel("compare", 1)
            .addLabel("connect", 2);

          if (progressFill) {
            timeline.fromTo(
              progressFill,
              { scaleX: 0 },
              { scaleX: 1, duration: 3, ease: "none" },
              0
            );
          }

          if (routePath) {
            timeline.fromTo(
              routePath,
              { strokeDashoffset: 1 },
              { strokeDashoffset: 0, duration: 3, ease: "none" },
              0
            );
          }

          if (orbit) {
            timeline.fromTo(
              orbit,
              { rotation: -12 },
              { rotation: 12, duration: 3, ease: "none" },
              0
            );
          }

          if (sweep) {
            timeline.fromTo(
              sweep,
              { xPercent: -145, autoAlpha: 0 },
              { xPercent: 160, autoAlpha: 0.85, duration: 3, ease: "none" },
              0
            );
          }

          triggerRef.current =
            ScrollTrigger.getById("mt-connection-journey-v2") ?? null;

          return () => {
            triggerRef.current = null;
          };
        }
      );

      /* Mobile: natural vertical storytelling, no forced pin. */
      media.add(
        "(max-width: 900px) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards = gsap.utils.toArray<HTMLElement>(
            "[data-mobile-step]",
            root
          );

          const triggers = cards.map((card, index) =>
            ScrollTrigger.create({
              trigger: card,
              start: "top 68%",
              end: "bottom 44%",
              onEnter: () => setActiveStep(steps[index].id),
              onEnterBack: () => setActiveStep(steps[index].id),
            })
          );

          return () => {
            triggers.forEach((trigger) => trigger.kill());
          };
        }
      );

      return () => {
        triggerRef.current = null;
        media.revert();
      };
    },
    { scope: rootRef }
  );

  return (
    <div className="mt-jv-root" ref={rootRef}>
      <div
        className="mt-jv-frame"
        ref={frameRef}
        data-active-step={activeStep}
      >
        {/* Visual instrument */}
        <div
          className="mt-jv-visual"
          data-active-step={activeStep}
        >
          <div className="mt-jv-visual-grain" />

          <div className="mt-jv-visual-header">
            <div className="mt-jv-brand-mark">
              <span className="mt-jv-brand-dot" />
              MT / CONNECTION JOURNEY
            </div>

            <div className="mt-jv-live-state">
              <i />
              INTERACTIVE MODEL
            </div>
          </div>

          <div className="mt-jv-stage">
            <svg
              className="mt-jv-route"
              viewBox="0 0 600 480"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                className="mt-jv-route-base"
                d="M70 365C145 365 138 107 270 107C410 107 368 365 530 365"
              />
              <path
                className="mt-jv-route-path"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset="1"
                d="M70 365C145 365 138 107 270 107C410 107 368 365 530 365"
              />
              <circle cx="70" cy="365" r="5" />
              <circle cx="270" cy="107" r="5" />
              <circle cx="530" cy="365" r="5" />
            </svg>

            <div className="mt-jv-orbit" />
            <div className="mt-jv-sweep" />

            {/* Scene 01: Discovery */}
            <div className="mt-jv-scene mt-jv-scene-discover">
              <span className="mt-jv-scene-index">01 / DISCOVER</span>

              <div className="mt-jv-search-device">
                <div className="mt-jv-device-header">
                  <span>DEFINE YOUR NEED</span>
                  <span>INPUT / 001</span>
                </div>

                <div className="mt-jv-search-field">
                  <svg
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-4-4" />
                  </svg>
                  <span>چه خدمتی نیاز داری؟</span>
                  <i />
                </div>

                <div className="mt-jv-search-chips">
                  <span>مشاوره</span>
                  <span>ترجمه مدارک</span>
                  <span>طراحی دیجیتال</span>
                </div>

                <div className="mt-jv-device-footer">
                  <span>SEARCH FIELD</span>
                  <span>READY TO EXPLORE</span>
                </div>
              </div>

              <span className="mt-jv-scene-coordinate mt-jv-coordinate-a">
                INPUT / 01
              </span>
              <span className="mt-jv-scene-coordinate mt-jv-coordinate-b">
                DISCOVERY SYSTEM
              </span>
            </div>

            {/* Scene 02: Review */}
            <div className="mt-jv-scene mt-jv-scene-compare">
              <span className="mt-jv-scene-index">02 / REVIEW</span>

              <div className="mt-jv-review-device">
                <div className="mt-jv-device-header">
                  <span>REVIEW FRAMEWORK</span>
                  <span>CRITERIA / 03</span>
                </div>

                <div className="mt-jv-review-columns">
                  <div className="mt-jv-review-column">
                    <span>WHAT MATTERS</span>
                    <strong>تخصص</strong>
                    <strong>شرایط همکاری</strong>
                    <strong>نمونه‌کار</strong>
                  </div>

                  <div className="mt-jv-review-column mt-jv-review-column-lines">
                    <span>INFORMATION</span>
                    <i /><i /><i />
                  </div>
                </div>

                <div className="mt-jv-review-foot">
                  <span />
                  STRUCTURED EVALUATION
                </div>
              </div>

              <span className="mt-jv-scene-coordinate mt-jv-coordinate-a">
                REVIEW / 02
              </span>
              <span className="mt-jv-scene-coordinate mt-jv-coordinate-b">
                FRAMEWORK IN PREPARATION
              </span>
            </div>

            {/* Scene 03: Connection */}
            <div className="mt-jv-scene mt-jv-scene-connect">
              <span className="mt-jv-scene-index">03 / CONNECT</span>

              <div className="mt-jv-connect-composition">
                <div className="mt-jv-party mt-jv-party-customer">
                  <span className="mt-jv-party-symbol">
                    <i />
                  </span>
                  <small>CUSTOMER</small>
                  <strong>نیاز و درخواست</strong>
                </div>

                <div className="mt-jv-link-bridge">
                  <span />
                  <i />
                  <span />
                </div>

                <div className="mt-jv-party mt-jv-party-provider">
                  <span className="mt-jv-party-symbol">
                    <i />
                  </span>
                  <small>SERVICE PROVIDER</small>
                  <strong>تخصص و پاسخ</strong>
                </div>
              </div>

              <div className="mt-jv-connect-caption">
                A BETTER CONNECTION STARTS WITH CLARITY
              </div>

              <span className="mt-jv-scene-coordinate mt-jv-coordinate-b">
                CONNECTION / 03
              </span>
            </div>
          </div>

          <div className="mt-jv-visual-footer">
            <div className="mt-jv-current-stage">
              <span>ACTIVE STAGE</span>
              <strong>
                {steps.find((step) => step.id === activeStep)?.label}
              </strong>
            </div>

            <div
              className="mt-jv-stage-controls"
              role="group"
              aria-label="انتخاب مرحله مسیر"
            >
              {steps.map((step) => (
                <button
                  key={step.id}
                  type="button"
                  aria-label={`رفتن به مرحله ${step.number}`}
                  aria-pressed={activeStep === step.id}
                  onClick={() => goToStep(step.id)}
                >
                  {step.number}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-jv-progress-track">
            <span className="mt-jv-progress-fill" />
          </div>
        </div>

        {/* Narrative */}
        <div
          className="mt-jv-story-stack"
          data-active-step={activeStep}
        >
          <article
            className="mt-jv-story mt-jv-story-discover"
            data-mobile-step="discover"
            aria-label="مرحله اول: کشف نیاز"
          >
            <div className="mt-jv-story-topline">
              <span>01 — START WITH YOUR NEED</span>
              <span>DISCOVER</span>
            </div>

            <div className="mt-jv-story-number">01</div>

            <h3>
              اول از همه،
              <br />
              <span>نیازت رو مشخص کن.</span>
            </h3>

            <p>
              با جست‌وجو یا انتخاب یکی از حوزه‌های خدمات MT شروع کن.
              دقیق‌تر بگو دنبال چه تخصص یا خدمتی هستی تا مسیرت روشن‌تر بشه.
            </p>

            <div className="mt-jv-story-status mt-jv-status-active">
              <i />
              <span>قابل استفاده در نسخه فعلی</span>
            </div>
          </article>

          <article
            className="mt-jv-story mt-jv-story-compare"
            data-mobile-step="compare"
            aria-label="مرحله دوم: بررسی اطلاعات"
          >
            <div className="mt-jv-story-topline">
              <span>02 — REVIEW WITH CLARITY</span>
              <span>REVIEW</span>
            </div>

            <div className="mt-jv-story-number">02</div>

            <h3>
              اطلاعات رو
              <br />
              <span>با معیار درست بسنج.</span>
            </h3>

            <p>
              در مسیر نهایی، تخصص، شرایط همکاری و نمونه‌کارها باید
              شفاف و قابل بررسی باشند؛ تا انتخاب بر اساس اطلاعات انجام بشه.
            </p>

            <div className="mt-jv-story-status">
              <i />
              <span>در حال آماده‌سازی</span>
            </div>
          </article>

          <article
            className="mt-jv-story mt-jv-story-connect"
            data-mobile-step="connect"
            aria-label="مرحله سوم: ارتباط"
          >
            <div className="mt-jv-story-topline">
              <span>03 — MAKE THE CONNECTION</span>
              <span>CONNECT</span>
            </div>

            <div className="mt-jv-story-number">03</div>

            <h3>
              از انتخاب،
              <br />
              <span>به ارتباط درست برس.</span>
            </h3>

            <p>
              بعد از تکمیل شبکه ارائه‌دهندگان و سازوکار ارتباط،
              مسیر درخواست و گفت‌وگو با متخصص از همین‌جا ادامه پیدا می‌کنه.
            </p>

            <div className="mt-jv-story-status">
              <i />
              <span>مرحله بعدی پلتفرم</span>
            </div>
          </article>
        </div>
      </div>

      <div className="mt-jv-note">
        <span>TRANSPARENT BY DESIGN</span>
        <p>
          در نسخه فعلی، جست‌وجو و انتخاب حوزه‌ها قابل استفاده است؛
          بررسی ارائه‌دهندگان و ارتباط مستقیم پس از تکمیل شبکه فعال می‌شوند.
        </p>
      </div>
    </div>
  );
}
