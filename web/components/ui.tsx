import Link from "next/link";
import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-none px-3 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  size,
  className = "mb-4",
}: {
  children: ReactNode;
  size?: "2xl";
  /** Spacing override; defaults to the standard mb-4 below the eyebrow. */
  className?: string;
}) {
  const sizeClass = size === "2xl" ? "text-2xl" : "text-sm sm:text-base";
  return (
    <p className={`${className} font-extrabold uppercase tracking-[0.14em] text-green ${sizeClass}`}>
      {children}
    </p>
  );
}

export function DataPending({ children = "Data to be provided" }: { children?: ReactNode }) {
  return <span className="data-pending">{children}</span>;
}

export function VerifyFlag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded bg-flag-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-flag">
      {children}
    </span>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "solid-light" | "outline" | "ghost";
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const base =
    "btn-hover-glow inline-flex items-center rounded-md px-5 py-3 text-sm font-bold uppercase tracking-[0.06em] transition-all duration-500 ease-out";
  const styles: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary: "btn-gradient text-white",
    "solid-light": "bg-white text-green hover:bg-green-soft",
    outline:
      "border border-white/40 text-white hover:border-white hover:bg-white/10",
    ghost:
      "border border-transparent bg-white text-green hover:border-green",
  };
  return (
    <Link href={href} className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={`${center ? "mx-auto max-w-2xl text-center" : "max-w-3xl"} mb-10`}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="text-3xl font-extrabold uppercase leading-[1.08] tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {intro ? (
        <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
