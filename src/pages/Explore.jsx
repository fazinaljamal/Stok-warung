import { ArrowUpRight, PackageSearch, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import ProductImage from '../components/ProductImage'
import StatusBadge from '../components/StatusBadge'

const stockFilters = [
  { value: 'semua', label: 'Semua stok' },
  { value: 'habis', label: 'Habis' },
  { value: 'rendah', label: 'Stok rendah' },
]

export default function Explore({ products }) {
  const [searchParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const requestedStatus = searchParams.get('status')
  const [stockFilter, setStockFilter] = useState(
    ['semua', 'habis', 'rendah'].includes(requestedStatus) ? requestedStatus : 'semua',
  )
  const [categoryFilter, setCategoryFilter] = useState('semua')
  const categories = [...new Set(products.map((product) => product.kategori))]
  const filteredProducts = useMemo(
    () => products.filter((product) => {
      const matchesName = product.nama.toLocaleLowerCase('id-ID').includes(search.trim().toLocaleLowerCase('id-ID'))
      const matchesStock = stockFilter === 'semua' || product.status === stockFilter
      const matchesCategory = categoryFilter === 'semua' || product.kategori === categoryFilter
      return matchesName && matchesStock && matchesCategory
    }),
    [products, search, stockFilter, categoryFilter],
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
      <PageHeader eyebrow="Katalog toko" title="Daftar produk" description="Cari produk, periksa ketersediaan, dan lihat informasi lengkapnya." />

      <section className="mt-6 rounded-xl border border-[#E5E2DC] bg-white p-4 sm:p-5" aria-label="Filter katalog">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" aria-label="Filter stok">
            {stockFilters.map((filter) => {
              const isActive = stockFilter === filter.value
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setStockFilter(filter.value)}
                  className={`min-h-10 rounded-xl px-3.5 text-sm font-semibold transition-colors ${
                    isActive ? 'bg-[#C2410C] text-white' : 'border border-[#E5E2DC] bg-white text-[#57534E] hover:bg-[#F7F6F3]'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>

          <div className="grid gap-3 sm:grid-cols-[minmax(220px,1fr)_190px] lg:w-[470px]">
            <label className="relative block">
              <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#78716C]" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Cari nama produk..."
                aria-label="Cari nama produk"
                className="min-h-11 w-full rounded-lg border border-[#E7E5E4] bg-white pl-10 pr-3 text-sm text-[#1C1917] outline-none transition focus:border-[#C2410C] focus:ring-2 focus:ring-[#C2410C]/15"
              />
            </label>
            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              aria-label="Filter kategori"
              className="min-h-11 rounded-lg border border-[#E7E5E4] bg-white px-3.5 text-sm font-medium text-[#57534E] outline-none focus:border-[#C2410C] focus:ring-2 focus:ring-[#C2410C]/15"
            >
              <option value="semua">Semua kategori</option>
              {categories.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
          </div>
        </div>
        <p className="mt-4 border-t border-[#f0eef1] pt-3 text-xs font-medium text-[#858089]">
          Menampilkan {filteredProducts.length} dari {products.length} produk
        </p>
      </section>

      {filteredProducts.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-[#D6D3D1] bg-white p-10 text-center">
          <PackageSearch size={28} className="mx-auto text-[#78716C]" />
          <p className="mt-3 font-medium text-[#44403C]">{products.length === 0 ? 'Belum ada produk' : 'Produk tidak ditemukan'}</p>
          <p className="mt-1 text-sm text-[#57534E]">{products.length === 0 ? 'Tambahkan produk pertama untuk mulai mengelola inventaris.' : 'Coba ubah kata pencarian atau filter.'}</p>
          {products.length === 0 ? (
            <Link to="/manage" className="mt-4 inline-flex min-h-10 items-center rounded-lg bg-[#C2410C] px-3 text-sm font-medium text-white hover:bg-[#9A3412]">Tambah Produk Pertama</Link>
          ) : (
            <button
              type="button"
              onClick={() => { setSearch(''); setStockFilter('semua'); setCategoryFilter('semua') }}
              className="mt-4 min-h-10 rounded-lg border border-[#E5E2DC] px-3 text-sm font-medium text-[#44403C] hover:bg-[#F7F6F3]"
            >
              Reset Filter
            </button>
          )}
        </div>
      ) : (
        <section className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4" aria-label="Katalog produk">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              to={`/explore/${product.id}`}
              className="group overflow-hidden rounded-xl border border-[#E5E2DC] bg-white transition-colors hover:border-[#D6D3D1]"
            >
              <div className="relative">
                <ProductImage product={product} className="aspect-[1.65] w-full" />
                <span className="absolute left-3 top-3 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#57534E]">
                  {product.kategori}
                </span>
                <span className="absolute right-3 top-3"><StatusBadge status={product.status} /></span>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="min-h-11 font-bold leading-5 text-[#29262d]">{product.nama}</h2>
                  <ArrowUpRight size={17} className="mt-0.5 shrink-0 text-[#A8A29E] transition-colors group-hover:text-[#C2410C]" aria-hidden="true" />
                </div>
                <div className="mt-3 flex items-end justify-between border-t border-[#EDF0EE] pt-3">
                  <p className="text-xs text-[#78716C]">Stok <strong className="ml-1 text-sm tabular-nums text-[#31413C]">{product.stok}</strong></p>
                  <p className="text-sm font-extrabold tabular-nums text-[#1C1917]">Rp {product.harga.toLocaleString('id-ID')}</p>
                </div>
              </div>
            </Link>
          ))}
        </section>
      )}
    </div>
  )
}
