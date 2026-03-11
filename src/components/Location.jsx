import { motion } from 'framer-motion'
import { MdLocationOn, MdSchedule, MdOpenInNew } from 'react-icons/md'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="bg-surface py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block font-mono text-xs tracking-widest uppercase text-primary mb-4"
          >
            — Dónde estamos
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-light text-3xl md:text-4xl text-text leading-tight"
          >
            Ubicación &{' '}
            <span className="font-semibold">Horario</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            {/* Address */}
            <div className="bg-white rounded-2xl border border-border p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-primary/8 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MdLocationOn className="text-primary text-lg" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-sm text-text mb-1">Dirección</p>
                  <p className="text-sm text-muted font-light leading-relaxed">
                    {siteConfig.business.address}
                  </p>
                  <p className="font-mono text-xs text-primary/70 mt-1">
                    Plus Code: {siteConfig.business.plusCode}
                  </p>
                </div>
              </div>
              <a
                href={siteConfig.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-blue-700 transition-colors mt-1"
              >
                Abrir en Google Maps
                <MdOpenInNew className="text-sm" />
              </a>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-primary/8 flex items-center justify-center flex-shrink-0">
                  <MdSchedule className="text-primary text-lg" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-sm text-text">Horario de Atención</p>
                  <p className="text-xs text-muted/70 font-light">Sujeto a confirmación del propietario</p>
                </div>
              </div>

              <div className="space-y-2">
                {siteConfig.hours.map((h, i) => (
                  <div
                    key={h.day}
                    className={`flex justify-between items-center py-2 border-b border-border/60 last:border-0 ${
                      h.day === 'Miércoles' ? 'bg-primary/4 -mx-2 px-2 rounded-lg' : ''
                    }`}
                  >
                    <span className={`text-sm font-light ${h.day === 'Miércoles' ? 'text-primary font-medium' : 'text-text'}`}>
                      {h.day}
                    </span>
                    <span className={`font-mono text-xs ${
                      h.hours === 'Por confirmar'
                        ? 'text-muted/60'
                        : 'text-primary font-medium'
                    }`}>
                      {h.hours}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs text-muted/60 font-light leading-snug bg-yellow-50 border border-yellow-100 rounded-lg p-3">
                ⚠ Solo se confirmó el horario del miércoles. Contacta al propietario para verificar el horario completo.
              </p>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-2xl overflow-hidden border border-border shadow-sm min-h-80 lg:min-h-0"
          >
            <iframe
              title="Ubicación Técnico Del Televisor"
              src={siteConfig.mapSrc}
              className="w-full h-full min-h-80"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
