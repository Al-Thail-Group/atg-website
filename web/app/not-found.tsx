import { Container, Button } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-28 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-green">
        404
      </p>
      <h1 className="mt-3 text-4xl font-extrabold uppercase tracking-tight text-ink">
        Page not found
      </h1>
      <p className="mx-auto mt-4 max-w-md text-ink-soft">
        This page isn&apos;t part of the prototype walkthrough yet.
      </p>
      <div className="mt-8 flex justify-center">
        <Button href="/">Back to home</Button>
      </div>
    </Container>
  );
}
