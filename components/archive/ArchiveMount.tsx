import Image from "next/image";

type ArchiveMountProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  credit?: string;
  priority?: boolean;
  sizes?: string;
};

export function ArchiveMount({
  src,
  alt,
  width,
  height,
  caption,
  credit,
  priority = false,
  sizes = "(min-width: 900px) 28vw, 90vw",
}: ArchiveMountProps) {
  return (
    <figure className="archive-mount">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        preload={priority}
        className="h-auto w-full"
      />
      <figcaption className="mt-3">
        <span className="caption block">{caption}</span>
        {credit ? <span className="caption mt-1 block">{credit}</span> : null}
      </figcaption>
    </figure>
  );
}
