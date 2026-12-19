export default function PageHeader({ eyebrow, title, description, action }) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && (
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#57534E]">
            <span className="size-1.5 rounded-full bg-[#C2410C]" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h1 className="text-xl font-semibold leading-tight tracking-tight text-[#1C1917] sm:text-2xl">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-sm leading-6 text-[#57534E]">{description}</p>}
      </div>
      {action}
    </div>
  )
}
