import Image from "next/image";

export function GalleryGrid({
  images,
  limit,
  altPrefix = "Swahili Komik Con",
}: {
  images: string[];
  limit?: number;
  altPrefix?: string;
}) {
  const shown = limit ? images.slice(0, limit) : images;
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-3.5">
      {shown.map((src, i) => (
        <div
          key={src}
          className="relative aspect-[4/5] overflow-hidden rounded-[14px] border-[3px] border-ink bg-white"
        >
          <Image
            src={src}
            alt={`${altPrefix}, photo ${i + 1}`}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
            sizes="(min-width: 1280px) 240px, (min-width: 768px) 33vw, 50vw"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
}
