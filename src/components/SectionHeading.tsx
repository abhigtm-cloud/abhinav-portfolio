export default function SectionHeading({
  index,
  title,
}: {
  index: string;
  title: string;
}) {
  return (
    <div className="flex items-baseline gap-4 mb-10">
      <span className="kicker text-accent">{index}</span>
      <h2 className="font-serif text-2xl sm:text-3xl text-foreground">{title}</h2>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}
