import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

import { checkoutHref } from "@/lib/checkout";
import { cn } from "@/lib/utils";

/** Espaço reservado para imagem: troque este bloco por um <img> quando tiver a arte. */
export function ImageSlot({ label, className }: { label: string; className?: string }) {
  return (
    <div
      data-image-slot={label}
      className={cn(
        "flex items-center justify-center rounded-3xl border-2 border-dashed border-primary/40 bg-secondary/60 p-4 text-center text-xs font-semibold tracking-wide text-primary/80",
        className,
      )}
    >
      [{label}]
    </div>
  );
}

export function BuyButton({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <a
      href={checkoutHref}
      data-checkout-link
      className={cn(
        "group inline-flex min-h-16 w-full items-center justify-center gap-2 rounded-full bg-cta px-8 py-4 text-center text-lg font-extrabold text-cta-foreground shadow-cta transition duration-200 hover:-translate-y-0.5 hover:bg-cta-hover focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-cta/40 active:translate-y-0 sm:w-auto sm:text-xl",
        className,
      )}
    >
      <span>{children}</span>
      <ArrowRight
        aria-hidden
        className="size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
      />
    </a>
  );
}

export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("px-5 py-20 sm:px-8 sm:py-28", className)}>
      <div className="mx-auto w-full max-w-5xl">{children}</div>
    </section>
  );
}

export function SectionHeading({
  title,
  text,
  className,
}: {
  title: string;
  text?: string;
  className?: string;
}) {
  return (
    <div className={cn("reveal mx-auto max-w-2xl text-center", className)}>
      <h2 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
        {title}
      </h2>
      {text ? (
        <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {text}
        </p>
      ) : null}
    </div>
  );
}

export function Microcopy({ items, className }: { items: string[]; className?: string }) {
  return (
    <p className={cn("text-balance text-sm font-semibold", className)}>{items.join(" · ")}</p>
  );
}
