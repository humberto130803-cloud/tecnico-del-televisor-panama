import { motion } from 'framer-motion'
import { MdVerified, MdSecurity, MdPersonPin } from 'react-icons/md'
import siteConfig from '../siteConfig'

const iconMap = { MdVerified, MdSecurity, MdPersonPin }

const BG_IMG = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80'

export default function About() {
  return (
    <section id="nosotros" className="bg-surface py-20 md:py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-block font-mono text-xs tracking-widest uppercase text-primary mb-4"
            >
              — ¿Por qué elegirnos?
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-heading font-light text-3xl md:text-4xl text-text leading-tight"
            >
              Calidad y <span className="font-semibold">confianza</span>
              <br />en cada reparación
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted font-light text-sm max-w-xs leading-relaxed"
          >
            Somos el taller de confianza de muchas familias panameñas. Nuestro compromiso es resolver tu problema con honestidad y precisión.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.whyUs.map((item, i) => {
            const Icon = iconMap[item.icon]
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative bg-white rounded-2xl p-8 border border-border overflow-hidden group"
              >
                {/* Number watermark */}
                <span className="absolute top-4 right-5 font-mono text-6xl font-bold text-border/60 leading-none select-none group-hover:text-primary/8 transition-colors duration-300">
                  {item.number}
                </span>

                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-primary/8 flex items-center justify-center mb-5">
                    {Icon && <Icon className="text-primary text-2xl" />}
                  </div>
                  <h3 className="font-heading font-semibold text-base text-text mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom image accent */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-12 relative h-48 md:h-64 rounded-2xl overflow-hidden"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${BG_IMG})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/90 to-primary/60" />
          <div className="absolute inset-0 flex items-center px-8 md:px-12">
            <div>
              <p className="font-mono text-white/50 text-xs tracking-widest uppercase mb-2">
                Calificación Google
              </p>
              <p className="font-heading font-light text-white text-2xl md:text-3xl">
                <span className="font-mono font-bold text-yellow-400">4.3</span> estrellas —{' '}
                <span className="font-light text-white/70">el respaldo de nuestros clientes</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
