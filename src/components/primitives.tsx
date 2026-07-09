import type { ReactNode } from "react";

export function ImagePlaceholder({
  className = "",
  label = "Fotografía · pendiente",
  ratio = "aspect-[4/5]",
}: {
  className?: string;
  label?: string;
  ratio?: string;
}) {
  return (
    <div className={`image-placeholder ${ratio} ${className}`} role="img" aria-label={label}>
      <div className="absolute inset-0 grid place-items-center">
        <span className="eyebrow text-muted-foreground/70">{label}</span>
      </div>
    </div>
  );
}

export function Section({
  children,
  className = "",
  as: Tag = "section",
}: {
  children: ReactNode;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}) {
  const Component = Tag as any;
  return (
    <Component className={`mx-auto max-w-[1600px] px-6 md:px-12 ${className}`}>
      {children}
    </Component>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="eyebrow">{children}</span>;
}

export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
}) {
  return (
    <section className="pt-40 md:pt-52 pb-20 md:pb-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        {eyebrow && <p className="eyebrow mb-8">{eyebrow}</p>}
        <h1 className="font-display text-[13vw] md:text-[9vw] lg:text-[7.5vw] leading-[0.95] tracking-[-0.02em] max-w-[12ch]">
          {title}
        </h1>
        {intro && (
          <p className="mt-10 max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
