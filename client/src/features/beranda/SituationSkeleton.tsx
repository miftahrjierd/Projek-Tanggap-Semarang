export default function SituationSkeleton() {
  return (
    <ul aria-hidden>
      {Array.from({ length: 4 }).map((_, i) => (
        <li key={i} className="flex gap-3 border-b border-line px-5 py-4 last:border-b-0">
          <span className="size-10 rounded-input bg-bg" />
          <span className="flex flex-1 flex-col gap-2 pt-1">
            <span className="h-4 w-1/2 rounded-input bg-line" />
            <span className="h-4 w-1/3 rounded-input bg-bg" />
          </span>
        </li>
      ))}
    </ul>
  );
}
