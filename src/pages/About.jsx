import { ShieldCheck, Store } from 'lucide-react'
import PageHeader from '../components/PageHeader'

export default function About() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
      <PageHeader eyebrow="Tentang" title="StokWarung" description="Aplikasi latihan untuk membantu pemilik warung mencatat dan memantau stok barang." />
      <section className="mt-7 overflow-hidden rounded-2xl border border-[#E6E9F2] bg-white">
        <div className="border-b border-[#EDF0EE] bg-[#F7F9F8] p-6 sm:p-8">
          <span className="grid size-12 place-items-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5]">
            <Store size={22} />
          </span>
          <h2 className="mt-5 text-xl font-bold tracking-tight text-[#17211F]">Tujuan aplikasi</h2>
          <p className="mt-3 max-w-2xl leading-7 text-[#7C8984]">StokWarung menyederhanakan pencatatan persediaan agar barang yang menipis lebih mudah diketahui. Seluruh perubahan data disimpan di browser dengan localStorage, tanpa akun atau data pribadi.</p>
        </div>
        <div className="flex items-start gap-3 p-6 sm:p-8">
          <ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#4F46E5]" />
          <p className="text-sm leading-6 text-[#7C8984]">Data produk tersimpan secara lokal di perangkat ini dan tidak memerlukan akun.</p>
        </div>
      </section>
    </div>
  )
}
