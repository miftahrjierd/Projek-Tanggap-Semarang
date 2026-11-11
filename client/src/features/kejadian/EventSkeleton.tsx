export default function EventSkeleton() {
  return (
    <ul aria-hidden>
      {Array.from({ length: 6 }).map((_, i) => (
        <li key={i} className="flex items-start gap-3 border-b border-line px-5 py-4">
          <span className="size-10 rounded-input bg-bg" />
          <span className="flex flex-1 flex-col gap-2 pt-1">
            <span className="h-4 w-3/5 rounded-input bg-line" />
            <span className="h-4 w-2/5 rounded-input bg-bg" />
          </span>
          <span className="h-7 w-20 rounded-input bg-bg" />
        </li>
      ))}
    </ul>
  )
}
