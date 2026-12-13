export function PageHeader({ title, desc }: { title: string; desc?: string }) {
  return (
    <div className="mb-4 space-y-1">
      <h1 className="text-2xl font-extrabold tracking-tight lg:text-3xl">{title}</h1>
      {desc && <p className="text-muted-foreground">{desc}</p>}
    </div>
  );
}
