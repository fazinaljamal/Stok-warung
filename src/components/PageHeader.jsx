export default function PageHeader({ eyebrow, title, description, action }) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && (
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#147D68]">
            <span className="size-1.5 rounded-full bg-[#147D68]" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h1 className="text-[2rem] font-bold leading-tight tracking-[-0.04em] text-[#17211F] sm:text-[2.5rem]">{title}</h1>
        {description && <p className="mt-3 max-w-2xl text-[15px] leading-7 text-[#7C8984]">{description}</p>}
      </div>
      {action}
    </div>
  )
}
