import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MdTv, MdMenu, MdClose } from 'react-icons/md'

const links = [
  { label: 'Servicios', href: '#servicios' },
  { label: '¿Por qué nosotros?', href: '#nosotros' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-sm border-b border-gray-100' : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-2 group">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-300 ${
              scrolled ? 'bg-primary' : 'bg-white/10 border border-white/20'
            }`}>
              <MdTv className={`text-lg transition-colors duration-300 ${scrolled ? 'text-white' : 'text-white'}`} />
            </div>
            <span className={`font-heading font-semibold text-sm tracking-tight transition-colors duration-300 ${
              scrolled ? 'text-text' : 'text-white'
            }`}>
              Técnico Del Televisor
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-7">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className={`text-sm font-medium transition-colors duration-200 hover:text-primary ${
                  scrolled ? 'text-muted' : 'text-white/80 hover:text-white'
                }`}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contacto"
              className={`text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200 ${
                scrolled
                  ? 'bg-primary text-white hover:bg-blue-700'
                  : 'bg-white text-primary hover:bg-white/90'
              }`}
            >
              Contáctanos
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-text' : 'text-white'
            }`}
          >
            {open ? <MdClose size={22} /> : <MdMenu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 bg-white shadow-lg border-b border-gray-100 md:hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-text py-3 border-b border-gray-50 last:border-0 hover:text-primary transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="mt-3 text-sm font-semibold px-4 py-3 rounded-lg bg-primary text-white text-center hover:bg-blue-700 transition-colors"
              >
                Contáctanos
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
