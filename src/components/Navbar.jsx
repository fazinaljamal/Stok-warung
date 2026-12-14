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
    isActive ? 'bg-[#EEF2FF] text-[#4F46E5]' : 'text-[#65718A] hover:bg-[#F5F7FB]'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-[#E6E9F2] bg-white px-4 py-5 shadow-[8px_0_28px_rgba(30,41,59,0.035)] lg:flex">
        <NavLink to="/" className="flex items-center gap-3 px-2" aria-label="StokWarung">
          <span className="grid size-11 place-items-center rounded-2xl bg-[#4F46E5] text-white shadow-[0_10px_24px_rgba(79,70,229,0.22)]">
            <Store size={20} strokeWidth={2.2} />
          </span>
          <div>
            <p className="text-[15px] font-extrabold tracking-tight text-[#172033]">StokWarung</p>
            <p className="mt-0.5 text-[11px] font-semibold text-[#8A94A8]">Manajemen inventaris</p>
          </div>
        </NavLink>

        <p className="mt-8 px-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#A0A8BA]">Menu utama</p>
        <nav className="mt-2 space-y-1.5" aria-label="Navigasi utama">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              title={label}
              aria-label={label}
              className={({ isActive }) =>
                `flex min-h-12 items-center gap-3 rounded-xl px-3 text-sm font-bold transition-colors ${
                  isActive ? 'border-[#DDE3FF] bg-[#EEF2FF] text-[#4F46E5] shadow-[inset_3px_0_0_#4F46E5]' : 'border-transparent text-[#65718A] hover:border-[#EDF0F6] hover:bg-[#F5F7FB] hover:text-[#172033]'
                }`
              }
            >
              <span className="grid size-8 place-items-center"><Icon size={18} strokeWidth={2} /></span>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto rounded-2xl border border-[#E6E9F2] bg-[#F8F9FD] p-4">
          <p className="text-xs font-bold text-[#4F46E5]">Mode lokal</p>
          <p className="mt-1 text-xs leading-5 text-[#7C869C]">Perubahan tersimpan aman di browser perangkat ini.</p>
        </div>
      </aside>

      <header className="sticky top-0 z-40 border-b border-[#E6E9F2] bg-white/95 backdrop-blur lg:hidden">
        <div className="flex h-[4.25rem] items-center justify-between px-4 sm:px-6">
          <NavLink to="/" className="flex items-center gap-3 rounded-lg font-bold tracking-tight text-[#17211F]" onClick={() => setOpen(false)}>
            <span className="grid size-9 place-items-center rounded-xl bg-[#4F46E5] text-white">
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
          <>
            <button
              type="button"
              className="fixed inset-0 top-[4.25rem] z-40 h-[calc(100vh-4.25rem)] w-full bg-[#172033]/20"
              aria-label="Tutup menu navigasi"
              onClick={() => setOpen(false)}
            />
            <nav className="absolute left-0 right-0 z-50 border-t border-[#E6E9F2] bg-white px-4 py-3 shadow-[0_18px_30px_rgba(30,41,59,0.12)] sm:px-6" aria-label="Navigasi mobile">
              {links.map(({ to, label, icon: Icon }) => (
                <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)} className={mobileLinkClass}>
                  <span className="grid size-8 place-items-center"><Icon size={18} /></span>
                  {label}
                </NavLink>
              ))}
            </nav>
          </>
        )}
      </header>
    </>
  )
}
