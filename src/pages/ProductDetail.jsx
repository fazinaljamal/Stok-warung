import { ArrowLeft, Boxes, Gauge, Tag, WalletCards } from 'lucide-react'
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
        <Link to="/explore" className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#4F46E5] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#4338CA]">
          <ArrowLeft size={17} />
          Kembali ke katalog
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-7 sm:px-6 sm:py-9 xl:px-9">
      <Link to="/explore" className="inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-[#7C869C] transition-colors hover:text-[#4F46E5]">
        <ArrowLeft size={17} />
        Kembali ke katalog
      </Link>
      <section className="mt-6 overflow-hidden rounded-[24px] border border-[#E6E9F2] bg-white shadow-[0_16px_36px_rgba(30,41,59,0.06)]">
        <div className="grid lg:grid-cols-[minmax(280px,.9fr)_minmax(0,1.1fr)]">
          <div className="bg-[#EEF2FF] p-5 sm:p-7">
            <ProductImage product={product} className="aspect-square w-full rounded-[18px] border border-white/70 shadow-sm" />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-[#EEF2FF] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#4F46E5]">
                <Tag size={13} />
                {product.kategori}
              </p>
              <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[#172033] sm:text-4xl">{product.nama}</h1>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <StatusBadge status={product.status} />
              <p className="text-sm text-[#7C869C]">{product.stok} unit tersedia di inventaris</p>
            </div>
            <div className="mt-7">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-[#65718A]">Level stok</span>
                <span className="font-bold text-[#172033]">{product.batasMinimum} minimum</span>
              </div>
              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#E8ECF4]">
                <div
                  className={`h-full rounded-full ${product.status === 'habis' ? 'bg-[#DC2626]' : product.status === 'rendah' ? 'bg-[#D97706]' : 'bg-[#2563EB]'}`}
                  style={{ width: `${Math.min(100, product.batasMinimum > 0 ? (product.stok / (product.batasMinimum * 2)) * 100 : product.stok > 0 ? 100 : 0)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="grid border-t border-[#E6E9F2] md:grid-cols-3">
          <div className="flex items-center gap-4 border-b border-[#E6E9F2] p-6 md:border-b-0 md:border-r sm:p-7">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]"><Boxes size={20} /></span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#9AA3B4]">Stok tersedia</p>
              <p className="mt-1 text-2xl font-extrabold tabular-nums text-[#172033]">{product.stok} <span className="text-sm font-semibold text-[#7C869C]">unit</span></p>
            </div>
          </div>
          <div className="flex items-center gap-4 border-b border-[#E6E9F2] p-6 md:border-b-0 md:border-r sm:p-7">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#FFF7E8] text-[#D97706]"><Gauge size={20} /></span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#9AA3B4]">Batas minimum</p>
              <p className="mt-1 text-2xl font-extrabold tabular-nums text-[#172033]">{product.batasMinimum} <span className="text-sm font-semibold text-[#7C869C]">unit</span></p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-6 sm:p-7">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#EAF3FF] text-[#2563EB]"><WalletCards size={20} /></span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#9AA3B4]">Harga satuan</p>
              <p className="mt-1 text-xl font-extrabold tabular-nums text-[#172033]">Rp {product.harga.toLocaleString('id-ID')}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
