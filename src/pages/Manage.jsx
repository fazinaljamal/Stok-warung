import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import ProductForm from '../components/ProductForm'
import ProductImage from '../components/ProductImage'
import StatusBadge from '../components/StatusBadge'
import { getProductStatus } from '../data/products'

export default function Manage({ products, setProducts }) {
  const [searchParams] = useSearchParams()
  const [formOpen, setFormOpen] = useState(() => searchParams.get('action') === 'tambah')
  const [editingProduct, setEditingProduct] = useState(null)
  const [deleteProductTarget, setDeleteProductTarget] = useState(null)

  function closeForm() {
    setFormOpen(false)
    setEditingProduct(null)
  }

  function saveProduct(fields) {
    if (editingProduct) {
      setProducts((current) => current.map((product) => (
        product.id === editingProduct.id
          ? { ...product, ...fields, status: getProductStatus(fields.stok, fields.batasMinimum) }
          : product
      )))
    } else {
      setProducts((current) => {
        const nextId = current.reduce((maxId, product) => Math.max(maxId, Number(product.id) || 0), 0) + 1
        return [...current, { ...fields, id: nextId, status: getProductStatus(fields.stok, fields.batasMinimum) }]
      })
    }

    closeForm()
  }

  function editProduct(product) {
    setEditingProduct(product)
    setFormOpen(true)
  }

  function deleteProduct(product) {
    setDeleteProductTarget(product)
  }

  function confirmDelete() {
    setProducts((current) => current.filter((item) => item.id !== deleteProductTarget.id))
    setDeleteProductTarget(null)
  }

  const lowStock = products.filter((product) => product.status === 'rendah').length
  const outOfStock = products.filter((product) => product.status === 'habis').length

  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
      <PageHeader
        eyebrow="Inventaris toko"
        title="Kelola produk"
        description="Tambah produk baru, perbarui stok, atau hapus produk yang tidak dijual lagi."
        action={
          <button
            type="button"
            onClick={() => { setEditingProduct(null); setFormOpen(true) }}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[#1C1917] px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-[#292524]"
          >
            <Plus size={18} />
            Tambah produk
          </button>
        }
      />

      <section className="mt-7 grid gap-3 sm:grid-cols-3" aria-label="Ringkasan inventaris">
        <div className="rounded-xl border border-[#E5E2DC] bg-white p-4">
          <p className="text-sm font-medium text-[#78716C]">Total produk</p>
          <p className="mt-1 text-2xl font-bold tabular-nums text-[#1C1917]">{products.length}</p>
        </div>
        <div className="rounded-xl border border-[#E5E2DC] bg-white p-4">
          <p className="text-sm font-medium text-[#78716C]">Stok menipis</p>
          <p className="mt-1 text-2xl font-bold tabular-nums text-[#a66a11]">{lowStock}</p>
        </div>
        <div className="rounded-xl border border-[#E5E2DC] bg-white p-4">
          <p className="text-sm font-medium text-[#78716C]">Produk habis</p>
          <p className="mt-1 text-2xl font-bold tabular-nums text-[#bd371b]">{outOfStock}</p>
        </div>
      </section>

      <section className="mt-5 overflow-hidden rounded-xl border border-[#E5E2DC] bg-white" aria-label="Daftar inventaris">
        <div className="flex items-center justify-between border-b border-[#EDF0EE] px-5 py-4 sm:px-6">
          <div>
            <h2 className="font-bold text-[#1C1917]">Semua produk</h2>
            <p className="mt-1 text-sm text-[#78716C]">Perubahan disimpan otomatis di browser.</p>
          </div>
        </div>
        <div className="hidden grid-cols-[minmax(0,2fr)_minmax(110px,.7fr)_minmax(120px,.8fr)_minmax(110px,.7fr)_110px] gap-4 border-b border-[#EDF0EE] bg-[#F7F9F8] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-[#78716C] md:grid">
          <span>Produk</span><span>Stok</span><span>Harga</span><span>Status</span><span className="text-right">Aksi</span>
        </div>

        {products.length === 0 ? (
          <div className="px-5 py-14 text-center">
            <p className="font-bold text-[#3d3940]">Inventaris masih kosong</p>
            <p className="mt-1 text-sm text-[#77727a]">Tambahkan produk pertama untuk mulai mencatat stok.</p>
          </div>
        ) : (
          <div className="divide-y divide-[#EDF0EE]">
            {products.map((product) => (
              <article key={product.id} className="grid gap-3 px-4 py-4 transition-colors hover:bg-[#fdfcfd] sm:px-6 md:grid-cols-[minmax(0,2fr)_minmax(110px,.7fr)_minmax(120px,.8fr)_minmax(110px,.7fr)_110px] md:items-center md:gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <ProductImage product={product} className="size-12 shrink-0 rounded-xl sm:size-14" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#29262d]">{product.nama}</p>
                    <p className="mt-1 truncate text-xs text-[#858089]">{product.kategori} · Minimum {product.batasMinimum}</p>
                  </div>
                </div>
                <p className="text-sm font-semibold tabular-nums text-[#514d54] md:block">
                  <span className="mr-2 text-xs font-medium text-[#96919a] md:hidden">Stok</span>
                  {product.stok} unit
                </p>
                <p className="text-sm font-semibold tabular-nums text-[#514d54]">
                  <span className="mr-2 text-xs font-medium text-[#96919a] md:hidden">Harga</span>
                  Rp {product.harga.toLocaleString('id-ID')}
                </p>
                <div><StatusBadge status={product.status} /></div>
                <div className="flex justify-end gap-2 md:justify-end">
                  <button
                    type="button"
                    onClick={() => editProduct(product)}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#e5e3e7] px-2.5 text-xs font-bold text-[#514d54] transition-colors hover:border-[#edb5a7] hover:bg-[#fff7f4] hover:text-[#bd371b]"
                    aria-label={`Edit ${product.nama}`}
                  >
                    <Pencil size={14} /> <span className="md:hidden">Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteProduct(product)}
                    className="grid size-9 place-items-center rounded-lg border border-[#e5e3e7] text-[#77727a] transition-colors hover:border-[#f0c7c0] hover:bg-[#fff3f0] hover:text-[#bd371b]"
                    aria-label={`Hapus ${product.nama}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {formOpen && <ProductForm product={editingProduct} onSave={saveProduct} onCancel={closeForm} />}

      {deleteProductTarget && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#1C1917]/40 p-4 backdrop-blur-[2px]" role="presentation">
          <section role="alertdialog" aria-modal="true" aria-labelledby="delete-title" className="w-full max-w-sm rounded-xl border border-[#E5E2DC] bg-white p-5 shadow-sm">
            <h2 id="delete-title" className="text-base font-semibold text-[#1C1917]">Hapus produk?</h2>
            <p className="mt-2 text-sm leading-6 text-[#57534E]">
              <strong className="text-[#44403C]">{deleteProductTarget.nama}</strong> akan dihapus dari inventaris. Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setDeleteProductTarget(null)} className="min-h-10 rounded-lg border border-[#E5E2DC] px-3 text-sm font-medium text-[#44403C]">Batal</button>
              <button type="button" onClick={confirmDelete} className="min-h-10 rounded-lg bg-[#BE123C] px-3 text-sm font-medium text-white hover:bg-[#9F1239]">Hapus</button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
