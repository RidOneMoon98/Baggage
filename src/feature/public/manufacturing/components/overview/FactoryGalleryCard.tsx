import Image from "next/image";
import { BadgeCheck, PackageCheck, Scissors, Spool } from "lucide-react";

import ManufacturingSurface from "../shared/ManufacturingSurface";
import type { GalleryImage } from "../../types/manufacturing.types";

const galleryIcons = [BadgeCheck, Spool, Scissors, PackageCheck];

export default function FactoryGalleryCard({
  image,
  index,
}: {
  image: GalleryImage;
  index: number;
}) {
  const featured = index === 0;
  const Icon = galleryIcons[index] ?? PackageCheck;

  return (
    <div className={featured ? "min-w-0 lg:row-span-3" : "min-w-0"}>
      <ManufacturingSurface className="group rounded-none! border-none! bg-transparent! bg-none! shadow-none!">
        <figure
          className={
            featured
              ? "flex h-full flex-col rounded-t-[5rem] rounded-b-2xl bg-[#671628] p-1.5 shadow-[0_20px_42px_-24px_#4c241cb0] sm:rounded-t-[8rem]"
              : "grid h-full grid-cols-[44%_1fr] items-center gap-4 border-b border-accent/35 pb-5 sm:grid-cols-[52%_1fr] sm:gap-7 lg:min-h-44 xl:min-h-52"
          }
        >
          <div
            className={
              featured
                ? "relative aspect-[6/5] w-full flex-1 overflow-hidden rounded-t-[4.7rem] border border-[#efd29f]/80 sm:rounded-t-[7.7rem] lg:aspect-auto lg:min-h-96"
                : "relative aspect-square w-full overflow-hidden rounded-tl-[2.5rem] rounded-br-[2.5rem] shadow-[4px_4px_0_#cfb78d] sm:aspect-video lg:aspect-[3/2]"
            }
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={
                featured
                  ? "(min-width: 1344px) 640px, (min-width: 1024px) 50vw, 100vw"
                  : "(min-width: 1344px) 310px, (min-width: 1024px) 25vw, 50vw"
              }
              className="object-cover object-[center_35%] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.06] motion-safe:group-active:scale-[1.035]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--light-x,50%)_var(--light-y,20%),#fff3ce38,transparent_55%)] opacity-0 motion-safe:transition-opacity motion-safe:duration-500 motion-safe:group-hover:opacity-100"
            />
          </div>
          <figcaption
            className={
              featured
                ? "flex items-center gap-4 rounded-b-xl border-x border-b border-dashed border-[#f0cf94]/60 bg-linear-to-br from-[#831f36] to-[#450d1d] px-4 py-5 text-[#fff6e8] sm:px-8 sm:py-7"
                : "min-w-0 text-[#37231c]"
            }
          >
            <span
              aria-hidden="true"
              className={
                featured
                  ? "grid size-11 shrink-0 place-items-center rounded-full border border-[#f0cf94] text-[#f0cf94]"
                  : "mb-3 flex items-center gap-3 text-[#84243c] sm:mb-5"
              }
            >
              <Icon className="size-6" strokeWidth={1.35} />
              {!featured && (
                <span className="h-px w-10 origin-left bg-accent/70 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-x-150" />
              )}
            </span>
            <span className="block font-serif text-[clamp(1.05rem,2vw,1.8rem)] leading-tight tracking-tight text-balance [overflow-wrap:anywhere]">
              {image.caption}
            </span>
          </figcaption>
        </figure>
      </ManufacturingSurface>
    </div>
  );
}
