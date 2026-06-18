interface SectionTitleProps {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionTitle({
  badge,
  title,
  description,
  align = "center",
}: SectionTitleProps) {
  return (
    <div
      className={`mb-16 ${
        align === "center" ? "text-center" : "text-left"
      }`}
    >
      {badge && (
        <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-red-600">
          {badge}
        </p>
      )}

      <h2 className="font-heading text-4xl font-bold md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}