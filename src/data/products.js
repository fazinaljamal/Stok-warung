export const initialProducts = [
  { id: 1, nama: 'Beras Wangi 5kg', kategori: 'Sembako', stok: 18, batasMinimum: 8, harga: 72000, status: 'aman', gambar: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=640&h=640&q=80' },
  { id: 2, nama: 'Minyak Goreng 2L', kategori: 'Sembako', stok: 6, batasMinimum: 10, harga: 36000, status: 'rendah', gambar: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=640&h=640&q=80' },
  { id: 3, nama: 'Gula Pasir 1kg', kategori: 'Sembako', stok: 3, batasMinimum: 6, harga: 16500, status: 'rendah', gambar: 'https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&w=640&h=640&q=80' },
  { id: 4, nama: 'Susu UHT Cokelat', kategori: 'Minuman', stok: 24, batasMinimum: 8, harga: 6500, status: 'aman', gambar: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=640&h=640&q=80' },
  { id: 5, nama: 'Air Mineral 600ml', kategori: 'Minuman', stok: 0, batasMinimum: 12, harga: 3500, status: 'habis', gambar: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=640&h=640&q=80' },
  { id: 6, nama: 'Sabun Cuci Cair', kategori: 'Rumah Tangga', stok: 11, batasMinimum: 5, harga: 19000, status: 'aman', gambar: 'https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&w=640&h=640&q=80' },
  { id: 7, nama: 'Tisu Kiloan', kategori: 'Rumah Tangga', stok: 4, batasMinimum: 7, harga: 22000, status: 'rendah', gambar: 'https://images.unsplash.com/photo-1584556812952-905ffd0c611a?auto=format&fit=crop&w=640&h=640&q=80' },
  { id: 8, nama: 'Keripik Singkong', kategori: 'Makanan', stok: 15, batasMinimum: 5, harga: 12000, status: 'aman', gambar: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=640&h=640&q=80' },
  { id: 9, nama: 'Telur Ayam 1kg', kategori: 'Sembako', stok: 9, batasMinimum: 5, harga: 29000, status: 'aman', gambar: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=640&h=640&q=80' },
  { id: 10, nama: 'Teh Celup 25 pcs', kategori: 'Minuman', stok: 7, batasMinimum: 8, harga: 8500, status: 'rendah', gambar: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=640&h=640&q=80' },
]

const categoryImages = {
  Sembako: initialProducts[0].gambar,
  Minuman: initialProducts[4].gambar,
  'Rumah Tangga': initialProducts[5].gambar,
  Makanan: initialProducts[7].gambar,
}

export function getProductStatus(stok, batasMinimum) {
  if (stok === 0) return 'habis'
  if (stok <= batasMinimum) return 'rendah'
  return 'aman'
}

export function getProductImage(product) {
  const legacyImageMap = {
    'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=640&h=640&q=80':
      'https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&w=640&h=640&q=80',
    'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=640&h=640&q=80':
      'https://images.unsplash.com/photo-1584556812952-905ffd0c611a?auto=format&fit=crop&w=640&h=640&q=80',
  }

  if (product.gambar && legacyImageMap[product.gambar]) return legacyImageMap[product.gambar]
  if (product.gambar) return product.gambar
  const savedProductImage = initialProducts.find((item) => item.id === product.id)?.gambar
  return savedProductImage ?? categoryImages[product.kategori] ?? initialProducts[0].gambar
}
