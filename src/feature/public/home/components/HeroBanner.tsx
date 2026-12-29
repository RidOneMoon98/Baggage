
"use client";

import { useState, useEffect } from "react";
import ExplorerViewer from "./hero/ExplorerViewer";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { Button, buttonVariants } from "@/src/components/ui/button";
const heroSerif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], display: "swap", variable: "--hero-serif" });
const heroSans = Manrope({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", variable: "--hero-sans" });
const FINISHES = [
  { name: "Explorer blue", color: "#107bc0" },
  { name: "Oxblood", color: "#6f2636" },
  { name: "Cognac", color: "#ae7445" },
  { name: "Obsidian", color: "#242726" },
  { name: "Limestone", color: "#c9bca0" },
];
export default function HeroBanner() {
  const [selectedFinish, setSelectedFinish] = useState(FINISHES[0]);
  const [autoRotate, setAutoRotate] = useState(true);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAutoRotate(!media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return (
    <section className={`${heroSerif.variable} ${heroSans.variable} relative grid min-h-[690px] grid-cols-[46%_54%] overflow-hidden bg-[radial-gradient(ellipse_at_70%_30%,#58313c_0%,#2c1b22_48%,#20171b_90%)] px-[5%] pb-[65px] text-[#f2e8d9] [font-family:var(--hero-sans),sans-serif] max-[1000px]:min-h-[670px] max-[700px]:min-h-0 max-[700px]:grid-cols-1 max-[700px]:px-[6%] max-[700px]:pb-[75px]`}>
      <div className="relative z-2 pt-[85px] pb-[50px] max-[1000px]:pt-[100px] max-[700px]:pt-[65px] max-[700px]:pb-[10px]">
        <div className="flex items-center gap-[10px] text-[9px] tracking-[2.5px] text-[#d7b69d]">
          <span aria-hidden="true" className="size-[6px] rounded-full bg-[#c49a75]" />
          SCULPTED TO BE REMEMBERED
        </div>
        <h1 className="mt-12 mb-[22px] text-[clamp(76px,8.3vw,122px)] leading-[0.86] font-normal tracking-[-4px] [font-family:var(--hero-serif),serif] max-[700px]:mt-[35px] max-[700px]:text-[90px] max-[380px]:text-[76px]">
          The art<br />of <em className="font-normal text-[#d6b69b]">carrying.</em>
        </h1>
        <p className="my-[30px] text-xs leading-[2] tracking-[0.3px] text-[#c3ada3] max-[700px]:text-[11px]">
          Quiet confidence. Unmistakable presence.<br />Objects of desire, designed around you.
        </p>
        <div className="mt-[35px] flex flex-wrap items-center gap-7 max-[700px]:gap-[18px]">
          <a href="#collection" className={buttonVariants({variant:"secondary",className:"h-auto gap-[25px] rounded-none bg-[#e7d8c6] px-[21px] py-4 text-[10px] font-normal text-[#2b1d21] hover:bg-white"})}>
            Discover the collection <ArrowUpRight aria-hidden="true" className="size-3" />
          </a>
          <a href="#atelier" className={buttonVariants({variant:"link",className:"h-auto gap-1 rounded-none p-0 text-[10px] font-normal text-[#e5d1bd]"})}>
            Create with us <ArrowUpRight aria-hidden="true" className="size-3" />
          </a>
        </div>
        <div className="mt-[90px] flex items-center gap-[17px] text-[8px] tracking-[2px] text-[#ad9389] max-[700px]:mt-10">
          <span>01 — 05</span><div aria-hidden="true" className="h-px w-[65px] bg-[#856c66]" /><span>THE FORME SIGNATURE</span>
        </div>
      </div>

      <div className="relative isolate min-w-0 max-[700px]:h-[460px] max-[380px]:h-[390px]">
        <div aria-hidden="true" className="absolute inset-x-0 top-[12%] bottom-[6%] rounded-[50%] border border-[#bb8c6c27]" />
        <ExplorerViewer color={selectedFinish.color} playing={autoRotate} />

        <div className="absolute right-0 bottom-[15px] left-[12%] z-3 flex items-center justify-between gap-5 max-[1000px]:left-0 max-[700px]:bottom-0 max-[380px]:gap-2">
          <div>
            <div className="my-[14px] flex gap-3">
              {FINISHES.map(finish => (
                <Button
                  key={finish.name}
                  variant="ghost"
                  size="icon"
                  aria-label={`${finish.name} back finish`}
                  aria-pressed={selectedFinish.name === finish.name}
                  onClick={() => setSelectedFinish(finish)}
                  style={{ backgroundColor: finish.color }}
                  className={`relative size-[17px] rounded-full border border-white/20 p-0 ${selectedFinish.name === finish.name ? "after:absolute after:-inset-[5px] after:rounded-full after:border after:border-[#c7a98a] after:content-['']" : ""}`}
                />
              ))}
            </div>
          </div>
          <Button
            variant="ghost"
            aria-label="Auto rotation"
            aria-pressed={autoRotate}
            onClick={() => setAutoRotate(value => !value)}
            className="size-11 shrink-0 rounded-full border border-[#d9b692]/45 bg-white/5 p-0 text-[#f6daba] hover:bg-white/10 hover:text-white"
          >
            {autoRotate ? <Pause className="size-3" aria-hidden="true" /> : <Play className="size-3" aria-hidden="true" />}
          </Button>
        </div>
      </div>
      <a
        href="#collection"
        aria-label="Scroll to product collections"
        className="group absolute bottom-3 left-1/2 z-4 flex size-12 -translate-x-1/2 items-center justify-center rounded-full border border-[#d7ae83]/60 bg-gradient-to-b from-[#d9ac81]/15 to-transparent text-[#f4d3ab] shadow-[inset_0_1px_3px_#ffe4c326,0_5px_18px_#12070b50] transition-colors hover:border-[#f4d3ab] hover:bg-[#d7ae83]/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f4d3ab]"
      >
        <span aria-hidden="true" className="absolute right-full mr-4 h-px w-16 bg-gradient-to-l from-[#d7ae83]/70 to-transparent sm:w-28" />
        <ArrowDown aria-hidden="true" strokeWidth={1.4} className="size-5 motion-safe:animate-bounce motion-safe:[animation-duration:1.8s] group-hover:animate-none" />
        <span aria-hidden="true" className="absolute left-full ml-4 h-px w-16 bg-gradient-to-r from-[#d7ae83]/70 to-transparent sm:w-28" />
      </a>
    </section>
  );
}
