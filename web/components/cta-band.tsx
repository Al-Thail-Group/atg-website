import { Container, Button } from "./ui";
import type { Cta } from "@/lib/site";

export function CtaBand({
  heading,
  ctas,
}: {
  heading: string;
  ctas: Cta[];
}) {
  return (
    <section className="bg-green-900 text-white">
      <Container className="flex flex-col gap-6 py-14 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="max-w-xl text-2xl font-extrabold uppercase leading-tight tracking-tight sm:text-3xl">
          {heading}
        </h2>
        <div className="flex flex-wrap gap-3">
          {ctas.map((c, i) => (
            <Button
              key={c.href}
              href={c.href}
              variant={i === 0 ? "solid-light" : "outline"}
            >
              {c.label}
            </Button>
          ))}
        </div>
      </Container>
    </section>
  );
}
