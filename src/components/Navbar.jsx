import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { BarChart3, Box, Info, LayoutDashboard, Menu, Store, X } from 'lucide-react'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/explore', label: 'Katalog produk', icon: Box },
  { to: '/manage', label: 'Kelola inventaris', icon: BarChart3 },
  { to: '/about', label: 'Tentang toko', icon: Info },
]

const mobileLinkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors ${
    isActive ? 'bg-[#E8F3EF] text-[#147D68]' : 'text-[#65716D] hover:bg-[#F3F6F4]'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 m-3 hidden w-[72px] flex-col items-center rounded-[24px] bg-[#1F2937] px-2 py-4 shadow-[0_16px_40px_rgba(23,33,31,0.12)] lg:flex">
        <NavLink to="/" className="grid size-11 place-items-center rounded-2xl bg-[#147D68] text-white" aria-label="StokWarung">
          <span className="grid size-11 place-items-center">
            <Store size={20} strokeWidth={2.2} />
          </span>
        </NavLink>

        <nav className="mt-8 space-y-2" aria-label="Navigasi utama">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              title={label}
              aria-label={label}
              className={({ isActive }) =>
                `relative grid size-12 place-items-center rounded-xl transition-colors ${
                  isActive ? 'bg-white text-[#147D68]' : 'text-[#AEB8B4] hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon size={19} strokeWidth={2} />
            </NavLink>
          ))}
        </nav>
      </aside>

      <header className="sticky top-0 z-40 border-b border-[#E2E7E4] bg-white/95 lg:hidden">
        <div className="flex h-[4.25rem] items-center justify-between px-4 sm:px-6">
          <NavLink to="/" className="flex items-center gap-3 rounded-lg font-bold tracking-tight text-[#17211F]" onClick={() => setOpen(false)}>
            <span className="grid size-9 place-items-center rounded-xl bg-[#147D68] text-white">
              <Store size={19} />
            </span>
            <span>StokWarung</span>
          </NavLink>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-xl text-[#17211F] transition-colors hover:bg-[#F3F6F4]"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
            onClick={() => setOpen((current) => !current)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        {open && (
          <nav className="border-t border-[#eeecef] bg-white px-4 py-3 sm:px-6" aria-label="Navigasi mobile">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)} className={mobileLinkClass}>
                <Icon size={18} />
                {label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>
    </>
  )
}
