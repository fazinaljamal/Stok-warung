export default function StatCard({ label, value, detail, icon: Icon, tone = 'green' }) {
  const tones = {
    dark: {
      card: 'border-[#242128] bg-[#242128] text-white',
      label: 'text-white/70',
      detail: 'border-white/15 text-white/65',
      icon: 'bg-white/10 text-white',
    },
    orange: {
      card: 'border-[#4F46E5] bg-[#4F46E5] text-white',
      label: 'text-white/80',
      detail: 'border-white/25 text-white/75',
      icon: 'bg-white/15 text-white',
    },
    neutral: {
      card: 'border-[#e5e3e7] bg-[#e7e6e8] text-[#242128]',
      label: 'text-[#65616a]',
      detail: 'border-[#d7d5d9] text-[#65616a]',
      icon: 'bg-white/75 text-[#49454d]',
    },
    green: {
      card: 'border-[#e5e3e7] bg-white text-[#242128]',
      label: 'text-[#65616a]',
      detail: 'border-[#eeecef] text-[#77727a]',
      icon: 'bg-[#e6f4ec] text-[#24784f]',
    },
    amber: {
      card: 'border-[#e5e3e7] bg-white text-[#242128]',
      label: 'text-[#65616a]',
      detail: 'border-[#eeecef] text-[#77727a]',
      icon: 'bg-[#fff1d9] text-[#a66a11]',
    },
    red: {
      card: 'border-[#e5e3e7] bg-white text-[#242128]',
      label: 'text-[#65616a]',
      detail: 'border-[#eeecef] text-[#77727a]',
      icon: 'bg-[#ffebe7] text-[#bd371b]',
    },
  }
  const style = tones[tone] ?? tones.green

  return (
    <article className={`rounded-2xl border p-5 transition-colors sm:p-5 ${style.card}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className={`text-sm font-semibold ${style.label}`}>{label}</p>
          <p className="mt-3 text-[2rem] font-bold leading-none tracking-tight tabular-nums">{value}</p>
        </div>
        {Icon && <span className={`grid size-11 place-items-center rounded-xl ${style.icon}`}><Icon size={20} strokeWidth={2} /></span>}
      </div>
      {detail && <p className={`mt-4 border-t pt-3 text-sm ${style.detail}`}>{detail}</p>}
    </article>
  )
}
