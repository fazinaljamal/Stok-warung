import { ArrowRight, Boxes, PackageCheck, TriangleAlert } from 'lucide-react'
import { Link } from 'react-router-dom'
import CategoryChart from '../components/CategoryChart'
import PageHeader from '../components/PageHeader'
import ProductImage from '../components/ProductImage'
import StatusBadge from '../components/StatusBadge'
import StockChart from '../components/StockChart'

export default function Dashboard({ products }) {
  const totalStock = products.reduce((sum, product) => sum + product.stok, 0)
  const lowStock = products.filter((product) => product.status === 'rendah').length
  const outOfStock = products.filter((product) => product.status === 'habis').length

  return (
    <div className="mx-auto max-w-[1500px] px-4 py-5 sm:px-6 sm:py-7 xl:px-8">
      <PageHeader
        eyebrow="Ringkasan toko"
        title="Overview"
        description="Pantau persediaan dan pergerakan stok toko."
        action={
          <Link to="/manage" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#147D68] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#106B5A]">
            Kelola produk
            <ArrowRight size={17} />
          </Link>
        }
      />

      <section className="mt-6 grid gap-4 xl:grid-cols-[minmax(0,2.1fr)_280px]">
        <article className="rounded-[20px] border border-[#E2E7E4] bg-white p-5 sm:p-6">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-bold tracking-tight text-[#17211F]">Analisis stok</h2>
              <p className="mt-1 text-sm text-[#7C8984]">Stok tersedia dibanding batas minimum</p>
            </div>
            <button type="button" className="rounded-lg border border-[#E2E7E4] px-3 py-2 text-xs font-bold text-[#65716D]">Bulan ini</button>
          </div>
          {products.length > 0 ? <StockChart products={products} /> : <p className="rounded-xl bg-[#F7F8F6] p-6 text-center text-sm text-[#7C8984]">Belum ada data produk.</p>}
        </article>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
          <article className="rounded-[20px] bg-[#1F2937] p-5 text-white">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-white/70">Total unit</p>
                <p className="mt-2 text-3xl font-bold tabular-nums">{totalStock}</p>
                <p className="mt-1 text-xs text-white/60">{products.length} produk terdaftar</p>
              </div>
              <span className="grid size-9 place-items-center rounded-xl bg-white/10"><Boxes size={18} /></span>
            </div>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-[#83BFAF]" style={{ width: `${products.length ? Math.max(12, (totalStock / Math.max(totalStock, 1)) * 100) : 0}%` }} />
            </div>
          </article>

          <article className="rounded-[20px] bg-[#DCE5E1] p-5 text-[#17211F]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold text-[#65716D]">Perlu perhatian</p>
                <p className="mt-2 text-3xl font-bold tabular-nums">{lowStock + outOfStock}</p>
                <p className="mt-1 text-xs text-[#65716D]">{lowStock} rendah · {outOfStock} habis</p>
              </div>
              <span className="grid size-9 place-items-center rounded-xl bg-white/70 text-[#147D68]"><TriangleAlert size={18} /></span>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-white/70 p-3"><p className="text-xs text-[#65716D]">Rendah</p><p className="mt-1 text-xl font-bold">{lowStock}</p></div>
              <div className="rounded-xl bg-white/70 p-3"><p className="text-xs text-[#65716D]">Habis</p><p className="mt-1 text-xl font-bold">{outOfStock}</p></div>
            </div>
          </article>
        </div>
      </section>

      <section className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,2.1fr)_280px]">
        <article className="overflow-hidden rounded-[20px] border border-[#E2E7E4] bg-white">
          <div className="flex items-center justify-between gap-4 border-b border-[#EDF0EE] px-5 py-4 sm:px-6">
            <div>
              <h2 className="text-base font-bold tracking-tight text-[#17211F]">Daftar produk</h2>
              <p className="mt-1 text-sm text-[#7C8984]">{products.length} produk terdaftar</p>
            </div>
            <Link to="/explore" className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-[#147D68]">Lihat semua <ArrowRight size={15} /></Link>
          </div>
          {products.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-[#7C8984]">Belum ada produk dalam inventaris.</p>
          ) : (
            <div className="divide-y divide-[#EDF0EE]">
              {products.slice(0, 5).map((product) => (
                <Link key={product.id} to={`/explore/${product.id}`} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-3.5 transition-colors hover:bg-[#F8FAF9] sm:grid-cols-[minmax(0,1.5fr)_80px_110px_auto] sm:px-6">
                  <div className="flex min-w-0 items-center gap-3">
                    <ProductImage product={product} className="size-11 shrink-0 rounded-xl" />
                    <div className="min-w-0"><p className="truncate text-sm font-bold text-[#17211F]">{product.nama}</p><p className="mt-0.5 truncate text-xs text-[#7C8984]">{product.kategori}</p></div>
                  </div>
                  <p className="hidden text-sm font-semibold tabular-nums text-[#65716D] sm:block">{product.stok} unit</p>
                  <p className="hidden text-sm font-semibold tabular-nums text-[#65716D] sm:block">Rp {product.harga.toLocaleString('id-ID')}</p>
                  <StatusBadge status={product.status} />
                </Link>
              ))}
            </div>
          )}
        </article>

        <article className="rounded-[20px] border border-[#E2E7E4] bg-white p-5">
          <div className="mb-2 flex items-center justify-between">
            <div><h2 className="text-base font-bold text-[#17211F]">Kategori</h2><p className="mt-1 text-xs text-[#7C8984]">Sebaran produk</p></div>
            <PackageCheck size={18} className="text-[#147D68]" />
          </div>
          <CategoryChart products={products} />
        </article>
      </section>
    </div>
  )
}
