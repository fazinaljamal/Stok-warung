import { useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { BarChart3, Box, Info, LayoutDashboard, Menu, Plus, X } from 'lucide-react'
import logoUrl from '../assets/logo.svg'

const menuGroups = [
  {
    label: 'Utama',
    items: [{ to: '/', label: 'Dashboard', icon: LayoutDashboard }],
  },
  {
    label: 'Operasional',
    items: [
      { to: '/explore', label: 'Katalog Produk', icon: Box },
      { to: '/manage', label: 'Kelola Stok', icon: BarChart3 },
    ],
  },
  {
    label: 'Lainnya',
    items: [{ to: '/about', label: 'Tentang Aplikasi', icon: Info }],
  },
]

const pageTitles = {
  '/': ['Ringkasan', 'Dashboard'],
  '/explore': ['Operasional', 'Katalog Produk'],
  '/manage': ['Operasional', 'Kelola Stok'],
  '/about': ['Lainnya', 'Tentang Aplikasi'],
}

export default function Navbar({ products = [] }) {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isProductDetail = location.pathname.startsWith('/explore/') && location.pathname !== '/explore'
  const [breadcrumb, title] = isProductDetail
    ? ['Operasional', 'Detail Produk']
    : (pageTitles[location.pathname] ?? ['Aplikasi', 'Halaman'])
  const attentionCount = products.filter((product) => product.status === 'rendah' || product.status === 'habis').length

  const navItemClass = ({ isActive }) =>
    `flex h-10 items-center gap-3 rounded-lg border px-3 text-sm transition-colors duration-150 ${
      isActive
        ? 'border-[#E5E2DC] bg-white font-medium text-[#1C1917] shadow-[0_1px_2px_rgba(0,0,0,0.04)] [&_svg]:text-[#C2410C]'
        : 'border-transparent font-normal text-[#57534E] hover:bg-[#E7E5E4]/50 hover:text-[#1C1917]'
    }`

  function closeDrawer() {
    setOpen(false)
  }

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-[#E5E2DC] bg-[#FAF9F6] px-3 py-4 lg:flex">
        <NavLink to="/" className="flex items-center gap-3 px-2" aria-label="StokWarung">
          <img src={logoUrl} alt="" className="size-9 rounded-lg object-cover" />
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold tracking-tight text-[#1C1917]">StokWarung</span>
            <span className="rounded bg-[#E7E5E4] px-1.5 py-0.5 text-[10px] font-medium text-[#57534E]">POS</span>
          </div>
        </NavLink>

        <div className="mt-7 space-y-6">
          {menuGroups.map((group) => (
            <div key={group.label}>
              <p className="mb-1.5 px-3 text-[11px] font-medium uppercase tracking-widest text-[#78716C]">{group.label}</p>
              <nav className="space-y-1" aria-label={`Menu ${group.label}`}>
                {group.items.map(({ to, label, icon: Icon }) => (
                  <NavLink key={to} to={to} end={to === '/'} className={navItemClass}>
                    <Icon size={18} strokeWidth={1.8} />
                    <span className="min-w-0 flex-1">{label}</span>
                    {to === '/explore' && (
                      <span className="rounded-full bg-[#E7E5E4] px-2 py-0.5 text-[10px] tabular-nums text-[#57534E]">{products.length}</span>
                    )}
                  </NavLink>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <div className="mt-auto border-t border-[#E5E2DC] pt-3">
          <button
            type="button"
            onClick={() => navigate('/explore?status=rendah')}
            className="w-full rounded-xl border border-[#E5E2DC] bg-white p-3 text-left transition-colors hover:border-[#D6D3D1]"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-[#44403C]">
              <span className="size-2 animate-pulse rounded-full bg-emerald-500" />
              Penyimpanan Lokal Aktif
            </div>
            <p className="mt-1.5 pl-4 text-[11px] text-[#57534E]">{attentionCount} barang perlu restock</p>
          </button>
        </div>
      </aside>

      <header className="fixed left-0 right-0 top-0 z-40 h-14 border-b border-[#E5E2DC] bg-white/85 backdrop-blur-md lg:left-64 lg:bg-white/80">
        <div className="flex h-full items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2 text-sm lg:gap-3">
            <NavLink to="/" className="flex items-center gap-2 font-semibold text-[#1C1917] lg:hidden" onClick={closeDrawer}>
              <img src={logoUrl} alt="" className="size-8 rounded-lg object-cover" />
              <span>StokWarung</span>
            </NavLink>
            <p className="hidden min-w-0 items-center gap-2 truncate text-sm lg:flex">
              <span className="text-[#A8A29E]">{breadcrumb}</span>
              <span className="text-[#D6D3D1]">/</span>
              <span className="font-medium text-[#44403C]">{title}</span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/manage?action=tambah')}
              className="hidden items-center gap-1.5 rounded-lg bg-[#C2410C] px-3 py-1.5 text-sm font-medium text-white hover:bg-[#9A3412] lg:inline-flex"
            >
              <Plus size={16} /> Tambah Produk
            </button>
            <button type="button" onClick={() => navigate('/manage?action=tambah')} className="grid size-9 place-items-center rounded-lg border border-[#E5E2DC] text-[#44403C] lg:hidden" aria-label="Tambah produk">
              <Plus size={18} />
            </button>
            <button type="button" onClick={() => setOpen((current) => !current)} className="grid size-9 place-items-center rounded-lg text-[#44403C] lg:hidden" aria-label={open ? 'Tutup menu' : 'Buka menu'}>
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" className="absolute inset-0 bg-[#1C1917]/30 backdrop-blur-[2px]" aria-label="Tutup menu" onClick={closeDrawer} />
          <aside className="absolute inset-y-0 left-0 w-[280px] bg-[#FAF9F6] p-3 shadow-xl">
            <div className="flex h-12 items-center justify-between px-2">
              <NavLink to="/" className="flex items-center gap-2" onClick={closeDrawer}>
                <img src={logoUrl} alt="" className="size-8 rounded-lg object-cover" />
                <span className="text-sm font-semibold">StokWarung</span>
              </NavLink>
              <button type="button" onClick={closeDrawer} className="grid size-10 place-items-center" aria-label="Tutup">
                <X size={20} />
              </button>
            </div>
            <div className="mt-5 space-y-5">
              {menuGroups.map((group) => (
                <div key={group.label}>
                  <p className="mb-1.5 px-3 text-[11px] font-medium uppercase tracking-widest text-[#78716C]">{group.label}</p>
                  {group.items.map(({ to, label, icon: Icon }) => (
                    <NavLink key={to} to={to} end={to === '/'} onClick={closeDrawer} className={navItemClass}>
                      <Icon size={18} /><span>{label}</span>
                    </NavLink>
                  ))}
                </div>
              ))}
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
