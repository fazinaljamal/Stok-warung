import { useState } from 'react'
import { X } from 'lucide-react'
import { getProductImage } from '../data/products'

const fieldClass = 'mt-1.5 w-full rounded-xl border border-[#DDE3F0] bg-white px-3.5 py-3 text-sm text-[#172033] outline-none transition focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15'

export default function ProductForm({ product, onSave, onCancel }) {
  const [values, setValues] = useState(() => ({
    nama: product?.nama ?? '',
    kategori: product?.kategori ?? '',
    stok: product?.stok ?? '',
    batasMinimum: product?.batasMinimum ?? '',
    harga: product?.harga ?? '',
    gambar: product ? getProductImage(product) : '',
  }))
  const [error, setError] = useState('')

  function updateField(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nama = values.nama.trim()
    const kategori = values.kategori.trim()
    const stok = Number(values.stok)
    const batasMinimum = Number(values.batasMinimum)
    const harga = Number(values.harga)
    const gambar = values.gambar.trim()

    if (!nama || !kategori) {
      setError('Nama produk dan kategori wajib diisi.')
      return
    }
    if (!Number.isInteger(stok) || stok < 0 || !Number.isInteger(batasMinimum) || batasMinimum < 0) {
      setError('Stok dan batas minimum harus berupa bilangan bulat nol atau lebih.')
      return
    }
    if (!Number.isFinite(harga) || harga <= 0) {
      setError('Harga harus lebih besar dari nol.')
      return
    }
    if (gambar) {
      try {
        const imageUrl = new URL(gambar)
        if (!['http:', 'https:'].includes(imageUrl.protocol)) throw new Error('URL gambar harus menggunakan HTTP atau HTTPS.')
      } catch {
        setError('Masukkan URL gambar yang valid atau kosongkan jika tidak tersedia.')
        return
      }
    }

    onSave({ nama, kategori, stok, batasMinimum, harga, gambar })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#211e23]/50 p-0 sm:items-center sm:p-5" role="presentation">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-form-title"
        onKeyDown={(event) => {
          if (event.key === 'Escape') onCancel()
        }}
        className="max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 shadow-xl sm:max-w-xl sm:rounded-3xl sm:p-7"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#4F46E5]">{product ? 'Ubah data' : 'Produk baru'}</p>
            <h2 id="product-form-title" className="mt-1 text-xl font-bold tracking-tight text-[#17211F]">
              {product ? 'Edit produk' : 'Tambah produk'}
            </h2>
            <p className="mt-1 text-sm text-[#747078]">Isi informasi produk dan stok dengan benar.</p>
          </div>
          <button type="button" onClick={onCancel} className="grid size-10 shrink-0 place-items-center rounded-xl text-[#65716D] transition hover:bg-[#F3F6F4] hover:text-[#17211F]" aria-label="Tutup form">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-semibold text-[#3d3940]">
            Nama produk
            <input autoFocus required name="nama" value={values.nama} onChange={updateField} className={fieldClass} placeholder="Contoh: Beras Wangi 5kg" />
          </label>

          <label className="block text-sm font-semibold text-[#3d3940]">
            Kategori
            <input required name="kategori" value={values.kategori} onChange={updateField} className={fieldClass} placeholder="Contoh: Sembako" />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block text-sm font-semibold text-[#3d3940]">
              Stok saat ini
              <input required name="stok" type="number" min="0" step="1" value={values.stok} onChange={updateField} className={fieldClass} />
            </label>
            <label className="block text-sm font-semibold text-[#3d3940]">
              Batas minimum
              <input required name="batasMinimum" type="number" min="0" step="1" value={values.batasMinimum} onChange={updateField} className={fieldClass} />
            </label>
          </div>

          <label className="block text-sm font-semibold text-[#3d3940]">
            Harga jual (Rp)
            <input required name="harga" type="number" min="1" step="1" value={values.harga} onChange={updateField} className={fieldClass} placeholder="Contoh: 15000" />
          </label>

          <label className="block text-sm font-semibold text-[#3d3940]">
            URL gambar <span className="font-normal text-[#8b878d]">(opsional)</span>
            <input name="gambar" type="text" inputMode="url" value={values.gambar} onChange={updateField} className={fieldClass} placeholder="https://..." />
          </label>

          {error && <p role="alert" className="rounded-xl border border-[#f2c5ba] bg-[#fff3ef] p-3 text-sm text-[#a93419]">{error}</p>}

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button type="button" onClick={onCancel} className="min-h-11 rounded-xl border border-[#dedde0] px-4 py-2.5 text-sm font-bold text-[#514d54] transition-colors hover:bg-[#f7f6f7]">
              Batal
            </button>
            <button type="submit" className="min-h-11 rounded-xl bg-[#4F46E5] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#4338CA]">
              {product ? 'Simpan perubahan' : 'Simpan produk'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
