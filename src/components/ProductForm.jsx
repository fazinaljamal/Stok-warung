import { useState } from 'react'
import { X } from 'lucide-react'
import { getProductImage } from '../data/products'

const fieldClass = 'mt-1.5 w-full rounded-lg border border-[#D6D3D1] bg-white px-3.5 py-2.5 text-sm text-[#1C1917] outline-none transition focus:border-[#C2410C] focus:ring-2 focus:ring-[#C2410C]/15'

export default function ProductForm({ product, onSave, onCancel }) {
  const [values, setValues] = useState(() => ({
    nama: product?.nama ?? '',
    kategori: product?.kategori ?? '',
    stok: product?.stok ?? '',
    batasMinimum: product?.batasMinimum ?? '',
    harga: product?.harga ?? '',
    gambar: product ? getProductImage(product) : '',
  }))
  const [errors, setErrors] = useState({})

  function updateField(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nama = values.nama.trim()
    const kategori = values.kategori.trim()
    const stok = Number(values.stok)
    const batasMinimum = Number(values.batasMinimum)
    const harga = Number(values.harga)
    const gambar = values.gambar.trim()

    const nextErrors = {}
    if (!nama) nextErrors.nama = 'Nama produk wajib diisi.'
    if (!kategori) nextErrors.kategori = 'Kategori wajib diisi.'
    if (!Number.isInteger(stok) || stok < 0) nextErrors.stok = 'Stok harus berupa bilangan bulat nol atau lebih.'
    if (!Number.isInteger(batasMinimum) || batasMinimum < 0) nextErrors.batasMinimum = 'Batas minimum harus berupa bilangan bulat nol atau lebih.'
    if (!Number.isFinite(harga) || harga <= 0) nextErrors.harga = 'Harga harus lebih besar dari nol.'
    if (gambar) {
      try {
        const imageUrl = new URL(gambar)
        if (!['http:', 'https:'].includes(imageUrl.protocol)) throw new Error()
      } catch {
        nextErrors.gambar = 'Masukkan URL gambar HTTP/HTTPS yang valid atau kosongkan.'
      }
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    onSave({ nama, kategori, stok, batasMinimum, harga, gambar })
  }

  const errorText = (name) => errors[name] ? <p className="mt-1.5 text-xs text-[#B91C1C]">{errors[name]}</p> : null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#1C1917]/40 p-0 backdrop-blur-[2px] sm:items-center sm:p-5" role="presentation">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-form-title"
        onKeyDown={(event) => {
          if (event.key === 'Escape') onCancel()
        }}
        className="max-h-[92vh] w-full overflow-y-auto rounded-t-xl bg-white p-5 shadow-sm sm:max-w-xl sm:rounded-xl sm:p-7"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#C2410C]">{product ? 'Ubah data' : 'Produk baru'}</p>
            <h2 id="product-form-title" className="mt-1 text-xl font-bold tracking-tight text-[#1C1917]">
              {product ? 'Edit produk' : 'Tambah produk'}
            </h2>
            <p className="mt-1 text-sm text-[#747078]">Isi informasi produk dan stok dengan benar.</p>
          </div>
          <button type="button" onClick={onCancel} className="grid size-10 shrink-0 place-items-center rounded-xl text-[#57534E] transition hover:bg-[#F3F6F4] hover:text-[#1C1917]" aria-label="Tutup form">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-semibold text-[#3d3940]">
            Nama produk
            <input autoFocus name="nama" value={values.nama} onChange={updateField} className={fieldClass} placeholder="Contoh: Beras Wangi 5kg" />
            {errorText('nama')}
          </label>

          <label className="block text-sm font-semibold text-[#3d3940]">
            Kategori
            <input name="kategori" value={values.kategori} onChange={updateField} className={fieldClass} placeholder="Contoh: Sembako" />
            {errorText('kategori')}
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block text-sm font-semibold text-[#3d3940]">
              Stok saat ini
              <input name="stok" type="number" min="0" step="1" value={values.stok} onChange={updateField} className={fieldClass} />
              {errorText('stok')}
            </label>
            <label className="block text-sm font-semibold text-[#3d3940]">
              Batas minimum
              <input name="batasMinimum" type="number" min="0" step="1" value={values.batasMinimum} onChange={updateField} className={fieldClass} />
              {errorText('batasMinimum')}
            </label>
          </div>

          <label className="block text-sm font-semibold text-[#3d3940]">
            Harga jual (Rp)
            <input name="harga" type="number" min="1" step="1" value={values.harga} onChange={updateField} className={fieldClass} placeholder="Contoh: 15000" />
            {errorText('harga')}
          </label>

          <label className="block text-sm font-semibold text-[#3d3940]">
            URL gambar <span className="font-normal text-[#8b878d]">(opsional)</span>
            <input name="gambar" type="text" inputMode="url" value={values.gambar} onChange={updateField} className={fieldClass} placeholder="https://..." />
            {errorText('gambar')}
          </label>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button type="button" onClick={onCancel} className="min-h-11 rounded-xl border border-[#dedde0] px-4 py-2.5 text-sm font-bold text-[#514d54] transition-colors hover:bg-[#f7f6f7]">
              Batal
            </button>
            <button type="submit" className="min-h-11 rounded-lg bg-[#C2410C] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9A3412]">
              {product ? 'Simpan perubahan' : 'Simpan produk'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
