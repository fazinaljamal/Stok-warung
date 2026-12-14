import { ArrowUpRight, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import ProductImage from '../components/ProductImage'
import StatusBadge from '../components/StatusBadge'

const stockFilters = [
  { value: 'semua', label: 'Semua stok' },
  { value: 'habis', label: 'Habis' },
  { value: 'rendah', label: 'Stok rendah' },
]

export default function Explore({ products }) {
  const [search, setSearch] = useState('')
  const [stockFilter, setStockFilter] = useState('semua')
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
    <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-6 sm:py-9 xl:px-9">
      <PageHeader eyebrow="Katalog toko" title="Daftar produk" description="Cari produk, periksa ketersediaan, dan lihat informasi lengkapnya." />

      <section className="mt-7 rounded-2xl border border-[#E6E9F2] bg-white p-4 sm:p-5" aria-label="Filter katalog">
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
                    isActive ? 'bg-[#172554] text-white' : 'bg-[#F5F7FB] text-[#65718A] hover:bg-[#EEF2FF]'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>

          <div className="grid gap-3 sm:grid-cols-[minmax(220px,1fr)_190px] lg:w-[470px]">
            <label className="relative block">
              <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7C8984]" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Cari nama produk..."
                aria-label="Cari nama produk"
                className="min-h-11 w-full rounded-xl border border-[#DDE3F0] bg-white pl-10 pr-3 text-sm text-[#172033] outline-none transition focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15"
              />
            </label>
            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              aria-label="Filter kategori"
              className="min-h-11 rounded-xl border border-[#DDE3F0] bg-white px-3.5 text-sm font-medium text-[#65718A] outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15"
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
        <p className="mt-5 rounded-2xl border border-dashed border-[#D6DDD9] bg-white p-10 text-center text-sm text-[#7C8984]">
          Produk tidak ditemukan. Coba ubah kata pencarian atau filter.
        </p>
      ) : (
        <section className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4" aria-label="Katalog produk">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              to={`/explore/${product.id}`}
              className="group overflow-hidden rounded-2xl border border-[#E6E9F2] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A5B4FC] hover:shadow-[0_14px_30px_rgba(45,55,72,0.08)]"
            >
              <div className="relative">
                <ProductImage product={product} className="aspect-[1.65] w-full" />
                <span className="absolute left-3 top-3 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#65716D]">
                  {product.kategori}
                </span>
                <span className="absolute right-3 top-3"><StatusBadge status={product.status} /></span>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="min-h-11 font-bold leading-5 text-[#29262d]">{product.nama}</h2>
                  <ArrowUpRight size={17} className="mt-0.5 shrink-0 text-[#94A09B] transition-colors group-hover:text-[#4F46E5]" aria-hidden="true" />
                </div>
                <div className="mt-3 flex items-end justify-between border-t border-[#EDF0EE] pt-3">
                  <p className="text-xs text-[#7C8984]">Stok <strong className="ml-1 text-sm tabular-nums text-[#31413C]">{product.stok}</strong></p>
                  <p className="text-sm font-extrabold tabular-nums text-[#17211F]">Rp {product.harga.toLocaleString('id-ID')}</p>
                </div>
              </div>
            </Link>
          ))}
        </section>
      )}
    </div>
  )
}
