import { MdTv, MdLocationOn, MdSchedule } from 'react-icons/md'
import siteConfig from '../siteConfig'

const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: '¿Por qué nosotros?', href: '#nosotros' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'Preguntas frecuentes', href: '#faq' },
]

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white/60">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                <MdTv className="text-primary text-base" />
              </div>
              <span className="font-heading font-semibold text-white text-sm">
                Técnico Del Televisor
              </span>
            </div>
            <p className="text-sm font-light leading-relaxed mb-4">
              Servicio técnico especializado en reparación de televisores en Panamá. Todas las marcas, atención personalizada.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-white/30 mb-4">
              Navegación
            </p>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm font-light hover:text-white transition-colors duration-200"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-white/30 mb-4">
              Contacto
            </p>
            <div className="flex items-start gap-2.5 mb-3">
              <MdLocationOn className="text-primary text-base mt-0.5 flex-shrink-0" />
              <p className="text-sm font-light leading-snug">
                {siteConfig.business.address}
              </p>
            </div>
            <div className="flex items-start gap-2.5">
              <MdSchedule className="text-primary text-base mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-light">Miércoles: 8:30 a.m. – 6:00 p.m.</p>
                <p className="text-xs text-white/30 font-light mt-0.5">
                  Otros días: por confirmar
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs font-light text-white/30">
            © {new Date().getFullYear()} Técnico Del Televisor — Panamá
          </p>
          <p className="text-xs font-light text-white/30">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary/70 hover:text-primary transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
