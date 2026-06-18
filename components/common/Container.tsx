import { cn } from "@/lib/utils";

interface ContainerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export default function Container({
  children,
  className,
  ...props
}: ContainerProps) {
  return (
    <section
      className={cn(
        "mx-auto w-full max-w-7xl px-6 lg:px-8",
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}