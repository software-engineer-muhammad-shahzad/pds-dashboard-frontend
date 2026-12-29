type Props = {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
};

export function PageHeader({ eyebrow, title, accent, description }: Props) {
  return (
    // On desktop the panel runs 2rem under the sidebar, behind its rounded corner.
    <div className="brand-panel px-4 pb-20 pt-28 sm:px-6 lg:-ml-8 lg:pl-14">
      <div className="mx-auto max-w-6xl sm:px-6">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm font-semibold text-gold-light">
          <span className="size-2 rounded-full bg-gold" />
          {eyebrow}
        </p>
        <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
          {title} <span className="text-gold-light">{accent}</span>
        </h1>
        <p className="mt-2 max-w-xl text-white/70">{description}</p>
      </div>
    </div>
  );
}
