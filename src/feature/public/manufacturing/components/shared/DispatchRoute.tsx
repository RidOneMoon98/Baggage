"use client";

import type { ReactNode } from "react";
import { Flag, PackageCheck } from "lucide-react";

const travel = {
  dur: "7s",
  repeatCount: "indefinite",
  keyTimes: "0;.09;.76;.94;1",
  calcMode: "spline",
  keySplines: "0 0 1 1;.34 0 .66 1;0 0 1 1;0 0 1 1",
} as const;

// Follow the SVG position so the cards stay aligned with the truck's easing and loop.
function followTruck(container: HTMLDivElement | null) {
  if (!container) return;
  const truck = container.querySelector<SVGUseElement>("[data-truck]");
  const cards = container.firstElementChild?.children;
  if (!truck || !cards?.length) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  let frame = 0;
  let active: Element | undefined;

  function highlight(card?: Element) {
    if (active === card) return;
    active?.removeAttribute("data-current");
    card?.setAttribute("data-current", "");
    active = card;
  }

  const update = () => {
    const progress = (truck.x.animVal.value - 116) / (484 - 116);
    const index = Math.min(cards.length - 1, Math.floor(progress * cards.length));
    highlight(cards[index]);
    frame = requestAnimationFrame(update);
  };

  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !reduced.matches) update();
    else highlight();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(container);
  reduced.addEventListener("change", sync);
  return () => {
    observer.disconnect();
    reduced.removeEventListener("change", sync);
    cancelAnimationFrame(frame);
    highlight();
  };
}

export default function DispatchRoute({ children }: { children: ReactNode }) {
  return (
    <div
      ref={followTruck}
      className="motion-safe:[&>div>div]:transition-[scale,translate,filter] motion-safe:[&>div>div]:duration-500 motion-safe:[&>div>div]:ease-out motion-safe:[&_[data-current]]:scale-[1.035] motion-safe:lg:[&_[data-current]]:scale-[1.065] motion-safe:[&_[data-current]]:-translate-y-1 motion-safe:[&_[data-current]]:drop-shadow-[0_8px_12px_#aa773837] [&_[data-current]_h3]:text-[#77172d]"
    >
      {children}
      <RouteAnimation />
    </div>
  );
}

function RouteAnimation() {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 104" className="mx-auto mt-12 w-full max-w-2xl overflow-visible sm:mt-16">
      <defs>
        <linearGradient id="route-gold" x2="0" y2="1">
          <stop stopColor="#f9dca2" />
          <stop offset=".55" stopColor="#bc8641" />
          <stop offset="1" stopColor="#96632c" />
        </linearGradient>
        <linearGradient id="route-wine" x2=".2" y2="1">
          <stop stopColor="#a33046" />
          <stop offset="1" stopColor="#50091c" />
        </linearGradient>
        <g id="route-van">
          <ellipse cy="23" rx="40" ry="3" fill="#523012" opacity=".17" />
          <rect x="-42" y="-28" width="55" height="38" rx="4" fill="url(#route-wine)" stroke="#c99854" strokeWidth="2" />
          <path d="M17-18h13L43-2v14H17Z" fill="url(#route-wine)" />
          <path d="M21-14h7l9 11H21Z" fill="#ffebc3" />
          <path d="M-43 10H44" stroke="#53332d" strokeWidth="5" />
          <path d="M-37 3H7M39 5h4" stroke="#f7d79d" strokeWidth="2" />
          <path d="M-27-11h23m-8-7 8 7-8 7" fill="none" stroke="#ffe4b0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {[-26, 28].map(x => (
            <g key={x}>
              <circle cx={x} cy="13" r="9" fill="#37262a" stroke="#f3f0e5" strokeWidth="2" />
              <circle cx={x} cy="13" r="4" fill="#e8be7e" />
            </g>
          ))}
        </g>
      </defs>

      <path d="M60 65H540" stroke="#b49058" strokeWidth="2" strokeDasharray="6 8" strokeLinecap="round" />
      <g className="motion-reduce:hidden">
        <rect x="62" y="63" height="4" rx="2" fill="url(#route-gold)">
          <animate {...travel} attributeName="width" values="0;54;422;478;478" />
          <animate {...travel} attributeName="opacity" values="0;1;1;1;0" />
        </rect>
        <use data-truck="" href="#route-van" y="42">
          <animate {...travel} attributeName="x" values="116;116;484;484;484" />
          <animate attributeName="opacity" dur="7s" repeatCount="indefinite" keyTimes="0;.05;.83;.91;1" values="0;1;1;0;0" />
        </use>
      </g>
      <use href="#route-van" x="300" y="42" className="hidden motion-reduce:block" />

      {[44, 556].map((x, index) => (
        <g key={x} transform={`translate(${x} 52)`}>
          <circle className="motion-reduce:hidden" fill="none" stroke="#c18b43" strokeWidth="2">
            <animate attributeName="r" dur="7s" repeatCount="indefinite" keyTimes={index ? "0;.76;.97;1" : "0;.04;.25;1"} values="34;34;51;51" />
            <animate attributeName="opacity" dur="7s" repeatCount="indefinite" keyTimes={index ? "0;.76;.8;.97;1" : "0;.04;.08;.25;1"} values="0;0;.95;0;0" />
          </circle>
          <circle r="36" fill="url(#route-gold)" className="drop-shadow-md" />
          <circle r="33" fill={index ? "url(#route-wine)" : "#fff9ed"} />
          <circle r="29" fill="none" stroke="#ce9e56" strokeDasharray="3 3" />
          {index ? (
            <Flag x="-15" y="-15" width="30" height="30" color="#ffe2a9" strokeWidth={1.6} />
          ) : (
            <PackageCheck x="-16" y="-16" width="32" height="32" color="#74182f" strokeWidth={1.6} />
          )}
        </g>
      ))}
    </svg>
  );
}
