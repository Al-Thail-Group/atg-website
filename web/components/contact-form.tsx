"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { COUNTRY_CODES, COUNTRY_BY_ISO, type CountryCode } from "@/lib/country-codes";

const SUBJECTS = [
  "Sell Scrap",
  "Buy Products",
  "Start Project",
];

const field =
  "mt-1 w-full rounded-card border border-white/30 bg-black/35 px-4 py-3 text-base font-semibold text-white outline-none focus:border-white/70 focus:ring-2 focus:ring-white/30 placeholder:font-semibold placeholder:text-white/60";
const label = "block text-base font-bold text-black";

/** Country calling-code picker: custom list (same look as the Subject dropdown) with search; shows just "+968". */
function PhoneCodeSelect() {
  const [open, setOpen] = useState(false);
  const [iso, setIso] = useState("");
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const hidden = useRef<HTMLInputElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const items = useMemo(() => {
    const t = q.trim().toLowerCase().replace(/^\+/, "");
    return t ? COUNTRY_CODES.filter((c) => c.name.toLowerCase().includes(t) || c.dial.startsWith(t)) : COUNTRY_CODES;
  }, [q]);
  const dial = iso ? COUNTRY_BY_ISO[iso]?.dial : "";

  useEffect(() => {
    if (!open) return;
    search.current?.focus();
    const close = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  useEffect(() => {
    list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  function openList() {
    const i = items.findIndex((c) => c.iso === iso);
    setActive(Math.max(0, i));
    setOpen(true);
  }

  function choose(c: CountryCode) {
    setIso(c.iso);
    hidden.current?.setCustomValidity("");
    setQ("");
    setOpen(false);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return openList();
      if (items.length) setActive((a) => (a + (e.key === "ArrowDown" ? 1 : items.length - 1)) % items.length);
    } else if (e.key === "Enter" && open) {
      e.preventDefault();
      if (items[active]) choose(items[active]);
    }
  }

  return (
    <div ref={root} className="relative mt-1 w-28 shrink-0 sm:w-32">
      {/* Invisible required input so the browser blocks submit until a country code is chosen. */}
      <input
        ref={hidden}
        name="phoneCode"
        value={iso}
        required
        onChange={() => {}}
        tabIndex={-1}
        aria-hidden
        onFocus={() => !open && openList()}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
      />
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Country code"
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className="flex h-full w-full items-center justify-between gap-2 rounded-card border border-white/30 bg-black/35 px-3 py-3 text-left text-base font-semibold text-white outline-none focus-visible:border-white/70 focus-visible:ring-2 focus-visible:ring-white/30"
      >
        {dial ? `+${dial}` : <span className="text-white/60">Code</span>}
        <span aria-hidden className="text-xs">▾</span>
      </button>
      {open ? (
        <div className="absolute left-0 top-full z-20 mt-2 w-72 max-w-[calc(100vw-2.5rem)] rounded-card border border-line bg-surface p-2 shadow-lg">
          <input
            ref={search}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Search country or code"
            aria-label="Search country"
            className="mb-2 w-full rounded border border-line bg-white px-3 py-2 text-[13px] font-semibold text-ink outline-none focus:border-green"
          />
          <ul ref={list} role="listbox" aria-label="Country code" className="max-h-56 overflow-y-auto">
            {items.map((c, i) => (
              <li
                key={c.iso}
                role="option"
                aria-selected={c.iso === iso}
                onMouseEnter={() => setActive(i)}
                onClick={() => choose(c)}
                className={`cursor-pointer rounded px-3 py-2 text-[13px] font-semibold ${
                  i === active ? "bg-green-soft text-green" : "text-ink-soft"
                }`}
              >
                {c.name} (+{c.dial})
              </li>
            ))}
            {items.length === 0 ? <li className="px-3 py-2 text-[13px] text-ink-mute">No match</li> : null}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

/** Subject picker: custom list so the popup matches the nav dropdown (white panel, green-soft hover). */
function SubjectSelect({ defaultValue = "" }: { defaultValue?: string }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(defaultValue);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const hidden = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  function choose(i: number) {
    setValue(SUBJECTS[i]);
    hidden.current?.setCustomValidity("");
    setOpen(false);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setActive(Math.max(0, SUBJECTS.indexOf(value)));
        return setOpen(true);
      }
      setActive((a) => (a + (e.key === "ArrowDown" ? 1 : SUBJECTS.length - 1)) % SUBJECTS.length);
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      choose(active);
    }
  }

  return (
    <div ref={root} className="flex items-center gap-3 px-4 py-2">
      <span id="subject-label" className="text-base font-bold text-white">
        Subject<span aria-hidden className="text-red-300"> *</span>
      </span>
      <div className="relative w-56 sm:w-72">
      {/* Invisible required input so the browser blocks submit until a subject is chosen. */}
      <input
        ref={hidden}
        name="subject"
        value={value}
        required
        onChange={() => {}}
        tabIndex={-1}
        aria-hidden
        onFocus={() => setOpen(true)}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
      />
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby="subject-label"
        onClick={() => {
          setActive(Math.max(0, SUBJECTS.indexOf(value)));
          setOpen((o) => !o);
        }}
        onKeyDown={onKeyDown}
        className="flex w-full items-center justify-between gap-3 rounded-card border border-white/30 bg-black/20 px-3 py-2 text-left text-base font-semibold text-white outline-none focus-visible:border-white/70"
      >
        {value || <span className="text-white/60">Select subject</span>}
        <span aria-hidden className="text-xs">▾</span>
      </button>
      {open ? (
        <ul
          role="listbox"
          aria-labelledby="subject-label"
          className="absolute left-0 top-full z-20 mt-2 w-full rounded-card border border-line bg-surface p-2 shadow-lg"
        >
          {SUBJECTS.map((s, i) => (
            <li
              key={s}
              role="option"
              aria-selected={s === value}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(i)}
              className={`cursor-pointer rounded px-3 py-2 text-[13px] font-semibold ${
                i === active ? "bg-green-soft text-green" : "text-ink-soft"
              }`}
            >
              {s}
            </li>
          ))}
        </ul>
      ) : null}
      </div>
    </div>
  );
}

export function ContactForm({ defaultSubject = "" }: { defaultSubject?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      form.reset();
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="rounded-card border border-black/25 bg-white/80 p-8 text-black">
        <h3 className="text-xl font-extrabold">Thank you. Your message has been sent.</h3>
        <p className="mt-2">We will get back to you as soon as we can.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      // One message for every empty required field; cleared on typing so the field can validate again.
      onInvalidCapture={(e) => {
        const el = e.target as HTMLInputElement;
        if (el.validity.valueMissing) el.setCustomValidity("Please fill in all fields");
      }}
      onInput={(e) => (e.target as HTMLInputElement).setCustomValidity("")}
      className="grid gap-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>
          Your Name<span aria-hidden className="text-red-700"> *</span>
          <input name="name" placeholder="Enter your name" required maxLength={100} autoComplete="name" className={field} />
        </label>
        <label className={label}>
          Your Email<span aria-hidden className="text-red-700"> *</span>
          <input name="email" type="email" placeholder="Enter your email" required maxLength={200} autoComplete="email" className={field} />
        </label>
        <label className={label}>
          Company<span aria-hidden className="text-red-700"> *</span>
          <input name="company" placeholder="Enter your company name" required maxLength={150} autoComplete="organization" className={field} />
        </label>
        <div className={label}>
          Phone<span aria-hidden className="text-red-700"> *</span>
          <div className="flex gap-2">
            <PhoneCodeSelect />
            <input
              name="phone"
              type="tel"
              inputMode="numeric"
              required
              minLength={4}
              maxLength={15}
              autoComplete="tel-national"
              aria-label="Phone number"
              placeholder="Enter your phone number"
              // Digits only; the country code is chosen separately.
              onInput={(e) => {
                e.currentTarget.value = e.currentTarget.value.replace(/\D/g, "");
              }}
              className={`${field} min-w-0 flex-1`}
            />
          </div>
        </div>
      </div>
      <div className={label}>
        Message<span aria-hidden className="text-red-700"> *</span>
        <div className="mt-1 rounded-card border border-white/30 bg-black/35 focus-within:border-white/70 focus-within:ring-2 focus-within:ring-white/30">
          <SubjectSelect defaultValue={defaultSubject} />
          <div className="border-t border-white/25" />
          <textarea
            name="message"
            required
            maxLength={4000}
            rows={4}
            aria-label="Message"
            placeholder="Enter your message"
            className="block w-full resize-y bg-transparent px-4 py-3 text-base font-semibold text-white outline-none placeholder:text-white/60"
          />
        </div>
      </div>
      {/* Honeypot: hidden from people, filled in by bots. */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />
      {state === "error" ? (
        <p role="alert" className="font-bold text-red-700">
          {error}
        </p>
      ) : null}
      <div>
        <button
          type="submit"
          disabled={state === "sending"}
          className="btn-hover-glow inline-flex items-center rounded-md btn-gradient px-6 py-3 text-sm font-bold uppercase tracking-[0.06em] text-white transition-all duration-500 ease-out disabled:opacity-60"
        >
          {state === "sending" ? "Sending..." : "Send message"}
        </button>
      </div>
    </form>
  );
}
