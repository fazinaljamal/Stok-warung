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
  const safeStock = products.filter((product) => product.status === 'aman').length
  const inventoryValue = products.reduce((sum, product) => sum + product.stok * product.harga, 0)

  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
      <PageHeader
        eyebrow="Ringkasan toko"
        title="Overview"
        description="Pantau persediaan dan pergerakan stok toko."
        action={
          <Link to="/manage" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[#1C1917] px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-[#292524]">
            Kelola produk
            <ArrowRight size={17} />
          </Link>
        }
      />

      <section className="mt-6 grid gap-4 xl:grid-cols-[minmax(0,2.1fr)_300px]">
        <article className="overflow-hidden rounded-xl border border-[#E5E2DC] bg-white">
          <div className="flex items-start justify-between gap-4 px-5 py-5 sm:px-6">
            <div>
              <h2 className="text-base font-bold tracking-tight text-[#1C1917]">Analisis stok</h2>
              <p className="mt-1 text-sm text-[#78716C]">Stok tersedia dibanding batas minimum</p>
            </div>
            <span className="rounded-lg border border-[#E5E2DC] bg-[#F8F9FD] px-3 py-2 text-xs font-bold text-[#78716C]">Data saat ini</span>
          </div>
          {products.length > 0 ? (
            <div className="border-t border-[#E7E5E4] px-3 pb-3 pt-4 sm:px-5 sm:pb-5">
              <div className="mb-3 grid grid-cols-3 gap-2 px-2">
                <div className="rounded-xl bg-[#F8F9FD] px-3 py-2.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#9AA3B4]">Total unit</p>
                  <p className="mt-1 text-lg font-extrabold tabular-nums text-[#1C1917]">{totalStock}</p>
                </div>
                <div className="rounded-xl bg-[#FFF7E8] px-3 py-2.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#B7791F]">Perlu perhatian</p>
                  <p className="mt-1 text-lg font-extrabold tabular-nums text-[#1C1917]">{lowStock + outOfStock}</p>
                </div>
                <div className="rounded-lg bg-[#FFF7ED] px-3 py-2.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#C2410C]">Stok aman</p>
                  <p className="mt-1 text-lg font-extrabold tabular-nums text-[#1C1917]">{safeStock}</p>
                </div>
              </div>
              <StockChart products={products} />
            </div>
          ) : (
            <p className="m-5 rounded-xl bg-[#F7F8FC] p-6 text-center text-sm text-[#78716C]">Belum ada data produk.</p>
          )}
        </article>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
          <article className="rounded-xl border border-[#1C1917] bg-[#1C1917] p-5 text-white">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold text-blue-100">Total unit</p>
                <p className="mt-2 text-3xl font-bold tabular-nums">{totalStock}</p>
                <p className="mt-1 text-xs text-blue-100">{products.length} produk terdaftar</p>
              </div>
              <span className="grid size-10 place-items-center rounded-xl bg-white/15"><Boxes size={19} /></span>
            </div>
            <div className="mt-5 flex items-center justify-between rounded-xl bg-white/10 px-3 py-2.5">
              <span className="text-xs text-blue-100">Nilai persediaan</span>
              <span className="text-sm font-bold tabular-nums">Rp {inventoryValue.toLocaleString('id-ID')}</span>
            </div>
          </article>

          <article className="rounded-xl border border-[#E5E2DC] bg-white p-5 text-[#1C1917]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold text-[#57534E]">Perlu perhatian</p>
                <p className="mt-2 text-3xl font-bold tabular-nums">{lowStock + outOfStock}</p>
                <p className="mt-1 text-xs text-[#57534E]">{lowStock} rendah · {outOfStock} habis</p>
              </div>
              <span className="grid size-9 place-items-center rounded-lg bg-[#FFFBEB] text-[#B45309]"><TriangleAlert size={18} /></span>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-white/70 p-3"><p className="text-xs text-[#57534E]">Rendah</p><p className="mt-1 text-xl font-bold">{lowStock}</p></div>
              <div className="rounded-xl bg-white/70 p-3"><p className="text-xs text-[#57534E]">Habis</p><p className="mt-1 text-xl font-bold">{outOfStock}</p></div>
              <div className="rounded-xl bg-white/70 p-3"><p className="text-xs text-[#57534E]">Aman</p><p className="mt-1 text-xl font-bold text-[#047857]">{safeStock}</p></div>
            </div>
          </article>
        </div>
      </section>

      <section className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,2.1fr)_300px]">
        <article className="overflow-hidden rounded-xl border border-[#E5E2DC] bg-white">
          <div className="flex items-center justify-between gap-4 border-b border-[#EDF0EE] px-5 py-4 sm:px-6">
            <div>
              <h2 className="text-base font-bold tracking-tight text-[#1C1917]">Daftar produk</h2>
              <p className="mt-1 text-sm text-[#78716C]">{products.length} produk terdaftar</p>
            </div>
            <Link to="/explore" className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-[#C2410C]">Lihat semua <ArrowRight size={15} /></Link>
          </div>
          {products.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-[#78716C]">Belum ada produk dalam inventaris.</p>
          ) : (
            <div className="divide-y divide-[#EDF0EE]">
              {products.slice(0, 5).map((product) => (
                <Link key={product.id} to={`/explore/${product.id}`} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-3.5 transition-colors hover:bg-[#F8FAF9] sm:grid-cols-[minmax(0,1.5fr)_80px_110px_auto] sm:px-6">
                  <div className="flex min-w-0 items-center gap-3">
                    <ProductImage product={product} className="size-11 shrink-0 rounded-xl" />
                    <div className="min-w-0"><p className="truncate text-sm font-bold text-[#1C1917]">{product.nama}</p><p className="mt-0.5 truncate text-xs text-[#78716C]">{product.kategori}</p></div>
                  </div>
                  <p className="hidden text-sm font-semibold tabular-nums text-[#57534E] sm:block">{product.stok} unit</p>
                  <p className="hidden text-sm font-semibold tabular-nums text-[#57534E] sm:block">Rp {product.harga.toLocaleString('id-ID')}</p>
                  <StatusBadge status={product.status} />
                </Link>
              ))}
            </div>
          )}
        </article>

        <article className="rounded-xl border border-[#E5E2DC] bg-white p-5">
          <div className="mb-2 flex items-center justify-between">
            <div><h2 className="text-base font-bold text-[#1C1917]">Kategori</h2><p className="mt-1 text-xs text-[#78716C]">Sebaran produk</p></div>
            <PackageCheck size={18} className="text-[#C2410C]" />
          </div>
          <CategoryChart products={products} />
        </article>
      </section>
    </div>
  )
}
