import { ManufacturingBlock } from "../shared/ManufacturingUi";
import FactoryGalleryCard from "./FactoryGalleryCard";
import type { CopyProps, GalleryImage } from "../../types/manufacturing.types";

export default function FactoryGallery({
  copy,
  images,
}: CopyProps & { images: GalleryImage[] }) {
  if (!images.length) return null;
  return (
    <ManufacturingBlock>
      <header className="grid gap-5 lg:grid-cols-[1.08fr_1fr] lg:items-end lg:gap-14">
        <div>
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.24em] text-[#7b2539]">
            <span aria-hidden="true" className="h-px w-12 bg-accent" />
            {copy.gallery.eyebrow}
          </p>
          <h2 className="mt-4 max-w-[18ch] font-serif text-[clamp(2.4rem,4.8vw,4.5rem)] leading-[1.04] tracking-tight text-balance text-[#33221d]">
            {copy.gallery.title}
          </h2>
        </div>
        <p className="max-w-2xl text-sm leading-7 text-pretty text-[#695b50] lg:mb-1 lg:border-l lg:border-accent/50 lg:pl-8 lg:text-base lg:leading-8">
          {copy.gallery.description}
        </p>
      </header>

      <div className="mt-9 grid gap-6 lg:mt-12 lg:grid-cols-[1.08fr_1fr] lg:gap-x-10">
        {images.map((image, index) => {
          const caption = copy.photos.galleryCaptions[index] ?? image.caption;
          return (
            <FactoryGalleryCard
              key={image.src}
              index={index}
              image={{ ...image, alt: image.alt || caption, caption }}
            />
          );
        })}
      </div>
    </ManufacturingBlock>
  );
}
