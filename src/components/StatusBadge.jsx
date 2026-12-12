export default function StatusBadge({ status }) {
  const styles = {
    aman: 'bg-[#e6f1eb] text-[#176b4d]',
    rendah: 'bg-[#fff2d9] text-[#9a6511]',
    habis: 'bg-[#fde7e4] text-[#b44a3e]',
  }
  const labels = { aman: 'Aman', rendah: 'Stok rendah', habis: 'Habis' }

  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${styles[status] ?? styles.aman}`}>
      {labels[status] ?? status}
    </span>
  )
}
