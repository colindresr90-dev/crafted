import type { ReactNode } from "react";

export function ImagePlaceholder({
  className = "",
  label = "Fotografía · pendiente",
  ratio = "aspect-[4/5]",
  src,
  alt,
}: {
  className?: string;
  label?: string;
  ratio?: string;
  src?: string;
  alt?: string;
}) {
  if (src) {
    return (
      <figure className={`figure-frame ${ratio} ${className}`}>
        <img src={src} alt={alt ?? label} loading="lazy" />
      </figure>
    );
  }
  return (
    <div className={`image-placeholder ${ratio} ${className}`} role="img" aria-label={label}>
      <div className="absolute inset-0 grid place-items-center px-6 text-center">
        <span className="eyebrow text-white/50">{label}</span>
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
  bgImage,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  bgImage?: string;
}) {
  if (bgImage) {
    return (
      <section className="relative pt-44 md:pt-56 pb-24 md:pb-40 overflow-hidden bg-ink text-background">
        <div className="absolute inset-0">
          <img src={bgImage} alt="" className="w-full h-full object-cover opacity-55" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/45 to-ink" />
        </div>
        <div className="relative mx-auto max-w-[1600px] px-6 md:px-12">
          {eyebrow && <p className="eyebrow mb-8 text-background/70">{eyebrow}</p>}
          <h1 className="font-display text-[13vw] md:text-[9vw] lg:text-[7.5vw] leading-[0.95] tracking-[-0.02em] max-w-[14ch]">
            {title}
          </h1>
          {intro && (
            <p className="mt-10 max-w-xl text-lg md:text-xl text-background/70 leading-relaxed">
              {intro}
            </p>
          )}
        </div>
      </section>
    );
  }
  return (
    <section className="pt-40 md:pt-52 pb-20 md:pb-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        {eyebrow && <p className="eyebrow mb-8">{eyebrow}</p>}
        <h1 className="font-display text-[13vw] md:text-[9vw] lg:text-[7.5vw] leading-[0.95] tracking-[-0.02em] max-w-[14ch]">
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
