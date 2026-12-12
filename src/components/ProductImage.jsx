import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { getProductImage } from '../data/products'

export default function ProductImage({ product, className = '' }) {
  const [failedImage, setFailedImage] = useState('')
  const image = getProductImage(product)

  return (
    <div className={`overflow-hidden bg-[#f2f2f3] ${className}`}>
      {image && failedImage !== image ? (
        <img
          src={image}
          alt={product.nama}
          loading="lazy"
          className="size-full object-cover"
          onError={() => setFailedImage(image)}
        />
      ) : (
        <span className="grid size-full place-items-center text-[#9a969b]" role="img" aria-label={`Gambar ${product.nama} tidak tersedia`}>
          <ImageOff size={22} />
        </span>
      )}
    </div>
  )
}
