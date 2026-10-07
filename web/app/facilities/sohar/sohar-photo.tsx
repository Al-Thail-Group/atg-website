import Image from "next/image";

/** Side photo on /facilities/sohar; zooms in slowly on hover (see .an-sohar-photo in about.css). */
export function SoharPhoto() {
  return (
    <figure className="an-sohar-photo">
      <Image
        src="/backgrounds/sohar-factory.jpg"
        alt="Aerial view of the Sohar Industrial Hub"
        width={1584}
        height={672}
        sizes="(min-width: 1280px) 41vw, 90vw"
      />
    </figure>
  );
}
