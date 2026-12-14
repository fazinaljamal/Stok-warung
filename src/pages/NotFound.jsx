import { ArrowLeft, CircleHelp } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
      <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5]">
        <CircleHelp size={25} />
      </span>
      <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-[#4F46E5]">404 · Halaman tidak ada</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#17211F] sm:text-4xl">Alamat ini belum terdaftar</h1>
      <p className="mt-3 text-[#7C8984]">Periksa kembali alamat yang dibuka atau kembali ke halaman utama.</p>
      <Link to="/" className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#4F46E5] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#4338CA]">
        <ArrowLeft size={17} />
        Kembali ke dashboard
      </Link>
    </div>
  )
}
