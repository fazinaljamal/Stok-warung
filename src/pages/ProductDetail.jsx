import { ArrowLeft, Tag } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import ProductImage from '../components/ProductImage'
import StatusBadge from '../components/StatusBadge'

export default function ProductDetail({ products }) {
  const { id } = useParams()
  const product = products.find((item) => item.id === Number(id))

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-3xl font-bold tracking-tight text-[#17211F]">Produk tidak ditemukan</h1>
        <p className="mt-3 text-[#7C8984]">ID “{id}” tidak ada dalam katalog lokal.</p>
        <Link to="/explore" className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#147D68] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#106B5A]">
          <ArrowLeft size={17} />
          Kembali ke katalog
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-7 sm:px-6 sm:py-9 xl:px-9">
      <Link to="/explore" className="inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-[#7C8984] transition-colors hover:text-[#147D68]">
        <ArrowLeft size={17} />
        Kembali ke katalog
      </Link>
      <section className="mt-6 overflow-hidden rounded-2xl border border-[#E2E7E4] bg-white">
        <div className="grid sm:grid-cols-[minmax(240px,.8fr)_minmax(0,1.2fr)]">
          <ProductImage product={product} className="aspect-square max-h-[440px] w-full sm:max-h-none" />
          <div className="flex flex-col justify-center border-b border-[#EDF0EE] bg-[#F7F9F8] p-6 sm:border-b-0 sm:border-l sm:p-8">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#147D68]">
                <Tag size={13} />
                {product.kategori}
              </p>
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#17211F] sm:text-3xl">{product.nama}</h1>
            </div>
            <div className="mt-5"><StatusBadge status={product.status} /></div>
          </div>
        </div>
        <div className="grid divide-y divide-[#eeecef] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="p-6 sm:p-7">
            <p className="text-sm font-medium text-[#77727a]">Stok tersedia</p>
            <p className="mt-2 text-3xl font-bold tabular-nums tracking-tight text-[#242128]">{product.stok}</p>
            <p className="mt-1 text-xs text-[#8b878d]">unit</p>
          </div>
          <div className="p-6 sm:p-7">
            <p className="text-sm font-medium text-[#77727a]">Batas minimum</p>
            <p className="mt-2 text-3xl font-bold tabular-nums tracking-tight text-[#242128]">{product.batasMinimum}</p>
            <p className="mt-1 text-xs text-[#8b878d]">unit</p>
          </div>
          <div className="p-6 sm:p-7">
            <p className="text-sm font-medium text-[#77727a]">Harga satuan</p>
            <p className="mt-2 text-2xl font-bold tabular-nums tracking-tight text-[#242128]">Rp {product.harga.toLocaleString('id-ID')}</p>
            <p className="mt-1 text-xs text-[#8b878d]">per unit</p>
          </div>
        </div>
      </section>
    </div>
  )
}
