export default function PageHeader({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <header className="flex items-center justify-between mb-8">
      <div>
        {eyebrow && <p className="text-[11px] uppercase tracking-wider text-muted mb-1">{eyebrow}</p>}
        <h1 className="font-display text-2xl font-semibold tracking-tight">{title}</h1>
      </div>
      {action}
    </header>
  );
}
