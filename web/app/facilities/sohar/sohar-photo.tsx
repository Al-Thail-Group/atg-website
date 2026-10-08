import Image from "next/image";

/** Side photo on /facilities/sohar; zooms in slowly on hover (see .an-sohar-photo in about.css). */
export function SoharPhoto({
  src = "/backgrounds/sohar-factory.jpg",
  alt = "Aerial view of the Sohar Industrial Hub",
  width = 1584,
  height = 672,
  side = "right",
}: {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  side?: "left" | "right";
}) {
  return (
    <figure className={`an-sohar-photo${side === "left" ? " an-sohar-photo--left" : ""}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 1280px) 41vw, 90vw"
      />
    </figure>
  );
}
