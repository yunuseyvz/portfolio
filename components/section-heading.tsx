export function SectionHeading({ title }: { title: string }) {
  return (
    <h2 className="mb-6 border-b border-border pb-3 font-display text-lg font-medium tracking-tight text-foreground">
      {title}
    </h2>
  );
}
