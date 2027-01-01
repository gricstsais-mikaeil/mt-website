"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function ConnectionVisual() {
  const networkSvgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = networkSvgRef.current;
    if (!svg) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const syncMotionPreference = () => {
      if (motionPreference.matches) {
        svg.pauseAnimations();
      } else {
        svg.unpauseAnimations();
      }
    };

    syncMotionPreference();
    motionPreference.addEventListener("change", syncMotionPreference);

    return () => {
      motionPreference.removeEventListener("change", syncMotionPreference);
    };
  }, []);

  return (
    <div
      className="mt-connection-visual"
      aria-hidden="true"
    >
      <div className="mt-visual-grid" />

      <div className="mt-visual-aura mt-aura-one" />
      <div className="mt-visual-aura mt-aura-two" />

      <svg
        ref={networkSvgRef}
        className="mt-network-lines"
        viewBox="0 0 640 640"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="mt-line-a" x1="70" y1="100" x2="560" y2="530">
            <stop stopColor="#A98FB9" />
            <stop offset=".48" stopColor="#D8B9C9" />
            <stop offset="1" stopColor="#A98FB9" />
          </linearGradient>

          <linearGradient id="mt-line-b" x1="90" y1="500" x2="550" y2="120">
            <stop stopColor="#D6B5C5" />
            <stop offset=".5" stopColor="#A98FB9" />
            <stop offset="1" stopColor="#CBB7D8" />
          </linearGradient>

          <radialGradient id="mt-node">
            <stop stopColor="#FFFFFF" />
            <stop offset=".3" stopColor="#E5CED7" />
            <stop offset="1" stopColor="#9A83AF" stopOpacity="0" />
          </radialGradient>

          <filter id="mt-glow">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g opacity=".17" stroke="white" strokeWidth="1">
          <circle cx="320" cy="320" r="118" />
          <circle cx="320" cy="320" r="177" />
          <circle cx="320" cy="320" r="236" />
        </g>

        <g
          stroke="url(#mt-line-a)"
          strokeWidth="1.7"
          strokeLinecap="round"
          opacity=".8"
        >
          <path
            id="mt-route-one"
            d="M75 270 C135 70 245 75 320 320 S485 550 570 350"
          />
          <path
            id="mt-route-two"
            d="M95 440 C190 565 245 470 320 320 S440 70 555 180"
          />
        </g>

        <g
          stroke="url(#mt-line-b)"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity=".55"
        >
          <path d="M115 145 C220 225 230 410 320 320 S450 170 530 485" />
          <path d="M75 370 C180 300 220 145 320 320 S465 495 560 270" />
        </g>

        <g fill="url(#mt-node)" filter="url(#mt-glow)">
          <circle cx="75" cy="270" r="12" />
          <circle cx="570" cy="350" r="12" />
          <circle cx="95" cy="440" r="12" />
          <circle cx="555" cy="180" r="12" />
          <circle cx="115" cy="145" r="9" />
          <circle cx="530" cy="485" r="9" />
        </g>

        <g fill="#A78DAF">
          <circle r="3">
            <animateMotion
              dur="7s"
              repeatCount="indefinite"
              path="M75 270 C135 70 245 75 320 320 S485 550 570 350"
            />
          </circle>
          <circle r="2.5">
            <animateMotion
              dur="9s"
              begin="-4s"
              repeatCount="indefinite"
              path="M95 440 C190 565 245 470 320 320 S440 70 555 180"
            />
          </circle>
        </g>
      </svg>

      <div className="mt-visual-orbit mt-orbit-a" />
      <div className="mt-visual-orbit mt-orbit-b" />

      <div className="mt-connection-core">
        <div className="mt-core-ring" />
        <div className="mt-core-glass">
          <div className="mt-core-highlight" />
          <Image
            src="/mt-wolf-mark.svg"
            alt=""
            width={100}
            height={100}
            className="mt-core-symbol"
          />
          <span className="mt-core-caption">CONNECTION ENGINE</span>
          <div className="mt-core-indicator">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>

      <div className="mt-connection-node mt-node-discover">
        <span className="mt-node-index">01</span>
        <span className="mt-node-copy">
          <strong>DISCOVER</strong>
          <small>فرصت‌ها رو پیدا کن</small>
        </span>
        <span className="mt-node-light" />
      </div>

      <div className="mt-connection-node mt-node-match">
        <span className="mt-node-index">02</span>
        <span className="mt-node-copy">
          <strong>MATCH</strong>
          <small>گزینه مناسب رو پیدا کن</small>
        </span>
        <span className="mt-node-light" />
      </div>

      <div className="mt-connection-node mt-node-connect">
        <span className="mt-node-index">03</span>
        <span className="mt-node-copy">
          <strong>CONNECT</strong>
          <small>به هم وصل شو</small>
        </span>
        <span className="mt-node-light" />
      </div>

      <div className="mt-visual-corner mt-corner-top">
        <span>MT / 001</span>
        <span>NETWORKED BY DESIGN</span>
      </div>

      <div className="mt-visual-corner mt-corner-bottom">
        <span>BETTER CONNECTIONS</span>
        <span>EST. FOR OPPORTUNITY</span>
      </div>
    </div>
  );
}
