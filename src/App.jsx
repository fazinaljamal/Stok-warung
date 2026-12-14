import { Navigate, Route, Routes } from 'react-router-dom'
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

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#172033]">
      <Navbar />
      <main className="min-h-[calc(100vh-4.25rem)] lg:min-h-screen lg:pl-[248px]">
        <Routes>
          <Route path="/" element={<Dashboard products={products} />} />
          <Route path="/explore" element={<Explore products={products} />} />
          <Route path="/explore/:id" element={<ProductDetail products={products} />} />
          <Route path="/manage" element={<Manage products={products} setProducts={setProducts} />} />
          <Route path="/about" element={<About />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
