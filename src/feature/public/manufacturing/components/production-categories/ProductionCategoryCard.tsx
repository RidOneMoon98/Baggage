// src/feature/public/manufacturing/components/production-categories/ProductionCategoryCard.tsx
"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, ImageOff } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import type { ProductPhoto } from "../../types/manufacturing.types";
import ManufacturingSurface from "../shared/ManufacturingSurface";

export default function ProductionCategoryCard({
  photo,
  label,
  description,
  action,
  selected,
  onSelect,
  unavailable,
}: {
  photo: ProductPhoto;
  label: string;
  description?: string | null;
  action: string;
  selected: boolean;
  onSelect: () => void;
  unavailable: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const hasImage = Boolean(photo.src.trim()) && failedSrc !== photo.src;

  return (
    <ManufacturingSurface
      className={cn(
        "group flex min-w-0 flex-col overflow-hidden rounded-t-full! rounded-b-none! border-primary/5! bg-surface! bg-none! shadow-[0_14px_35px_-24px_rgba(0,0,0,0.25)]! transition-[transform,box-shadow]! hover:shadow-[0_28px_50px_-24px_rgba(50,34,17,0.32)]! motion-safe:active:scale-[0.985]",
        selected && "ring-2 ring-accent/60",
      )}
    >
      <div className="relative isolate aspect-[4/5] w-full shrink-0 overflow-hidden bg-linear-to-b from-surface-muted via-surface to-background [perspective:900px]">
        {hasImage ? (
          <>
            <Image
              src={photo.src}
              alt={photo.name}
              fill
              unoptimized={photo.kind === "local"}
              sizes="(max-width:640px) 90vw,(max-width:1024px) 45vw,30vw"
              onError={() => setFailedSrc(photo.src)}
              className="select-none object-cover object-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:[transform:translateZ(48px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] motion-safe:group-active:[transform:translateZ(28px)_rotateX(3deg)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--light-x,50%)_var(--light-y,20%),#ffffff38,transparent_48%)] opacity-0 motion-safe:transition-opacity motion-safe:group-hover:opacity-100"
            />
          </>
        ) : (
          <div
            role="status"
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(ellipse_at_50%_72%,#a58b6526,transparent_36%)] px-8 text-center text-sm text-secondary"
          >
            <ImageOff className="size-10 text-accent/70" strokeWidth={1.25} />
            {unavailable}
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-linear-to-t from-surface via-surface/90 to-transparent px-4 pt-10 pb-7 text-[9px] font-medium tracking-[0.15em] text-secondary uppercase"
        >
          {action}
          <ArrowUpRight className="ml-1 size-3" />
        </div>
      </div>

      <div className="flex flex-1 flex-col border-t border-border/40 bg-surface p-5 sm:p-6">
        <p className="text-[10px] font-semibold tracking-[0.16em] text-secondary uppercase">
          {label}
        </p>
        <h3 className="mt-3 min-h-[2.25em] font-serif text-[clamp(1.5rem,2vw,1.85rem)] leading-[1.12] tracking-tight text-primary [overflow-wrap:anywhere]">
          {photo.name}
        </h3>
        <Button
          variant={selected ? "default" : "outline"}
          className="mt-6 w-full justify-between rounded-xl text-xs group-hover:bg-primary group-hover:text-primary-foreground"
          aria-label={`${action}: ${photo.name}`}
          aria-pressed={selected}
          onClick={onSelect}
        >
          <span
            aria-hidden="true"
            className="absolute top-[10%] right-[12%] z-10 grid size-10 place-items-center rounded-full bg-white/90 text-primary shadow-sm"
          >
            <ArrowUpRight />
          </span>
          {action}
          <ArrowUpRight className="text-accent" aria-hidden="true" />
        </Button>
        {description && (
          <p className="mt-3 line-clamp-2 text-xs leading-6 text-secondary [overflow-wrap:anywhere]">
            {description}
          </p>
        )}
      </div>
    </ManufacturingSurface>
  );
}
