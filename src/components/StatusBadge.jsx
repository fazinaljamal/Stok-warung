import { AlertTriangle, CheckCircle2, CircleX } from 'lucide-react'

export default function StatusBadge({ status }) {
  const styles = {
    aman: 'border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]',
    rendah: 'border-[#FEF08A] bg-[#FEFCE8] text-[#A16207]',
    habis: 'border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]',
  }
  const labels = { aman: 'Aman', rendah: 'Stok rendah', habis: 'Habis' }
  const icons = { aman: CheckCircle2, rendah: AlertTriangle, habis: CircleX }
  const Icon = icons[status] ?? CheckCircle2

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs font-medium ${styles[status] ?? styles.aman}`}>
      <Icon size={13} strokeWidth={2} />
      {labels[status] ?? status}
    </span>
  )
}
