import Image from "next/image";

/** Side photo on /facilities/sohar; zooms in slowly on hover (see .an-sohar-photo in about.css). */
export function SoharPhoto({
  src = "/story/story-7.jpg", // same framing as the About story: the road and the strip in front are cropped out
  alt = "Aerial view of Madayn Sohar (Non Ferrous Division)",
  width = 1600,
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
