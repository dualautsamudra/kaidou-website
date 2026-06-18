interface SectionTitleProps {
  badge?: string;
  title: string;
  description?: string;
}

export default function SectionTitle({
  badge,
  title,
  description,
}: SectionTitleProps) {
  return (
    <div className="mb-16 text-center">
      {badge && (
        <p className="mb-3 font-semibold uppercase tracking-widest text-red-600">
          {badge}
        </p>
      )}

      <h2 className="text-4xl font-bold">{title}</h2>

      {description && (
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}