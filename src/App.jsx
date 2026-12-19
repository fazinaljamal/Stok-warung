import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import { useLocalStorage } from './hooks/useLocalStorage'
import { initialProducts } from './data/products'
import Dashboard from './pages/Dashboard'
import Explore from './pages/Explore'
import ProductDetail from './pages/ProductDetail'
import Manage from './pages/Manage'
import About from './pages/About'
import NotFound from './pages/NotFound'

function App() {
  const [products, setProducts] = useLocalStorage('stok-warung-products', initialProducts)
  const location = useLocation()

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F6F3] text-[#1C1917]">
      <Navbar products={products} />
      <main className="min-h-screen pt-14 lg:pl-64">
        <Routes>
          <Route path="/" element={<Dashboard products={products} />} />
          <Route path="/explore" element={<Explore products={products} />} />
          <Route path="/explore/:id" element={<ProductDetail products={products} />} />
          <Route path="/manage" element={<Manage key={location.key} products={products} setProducts={setProducts} />} />
          <Route path="/about" element={<About />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
