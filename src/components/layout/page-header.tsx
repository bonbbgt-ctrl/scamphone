export function PageHeader({ title, desc }: { title: string; desc?: string }) {
  return (
    <header className="mb-5 space-y-2">
      <h1 className="text-[1.55rem] font-extrabold leading-tight tracking-[-.035em] text-foreground sm:text-[1.8rem]">
        {title}
      </h1>
      {desc && (
        <p className="max-w-3xl text-sm leading-6 text-muted-foreground sm:text-[.95rem]">
          {desc}
        </p>
      )}
      <div className="h-1 w-12 rounded-full bg-brand/80" aria-hidden="true" />
    </header>
  );
}
