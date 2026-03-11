import { motion } from 'framer-motion'
import {
  MdTv, MdSearch, MdMonitor, MdMemory,
  MdStorefront, MdDevicesOther, MdHeadsetMic,
} from 'react-icons/md'
import siteConfig from '../siteConfig'

const iconMap = {
  MdTv, MdSearch, MdMonitor, MdMemory,
  MdStorefront, MdDevicesOther, MdHeadsetMic,
}

export default function Services() {
  return (
    <section id="servicios" className="bg-white py-20 md:py-28">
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
            — Lo que hacemos
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-light text-3xl md:text-4xl text-text max-w-xl leading-tight"
          >
            Nuestros <span className="font-semibold">Servicios</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 h-px w-16 bg-primary origin-left"
          />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {siteConfig.services.map((s, i) => {
            const Icon = iconMap[s.icon]
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(26,110,255,0.12)' }}
                className="group p-6 rounded-2xl border border-border bg-white cursor-default transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/8 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors duration-200">
                  {Icon && <Icon className="text-primary text-xl" />}
                </div>
                <h3 className="font-heading font-semibold text-sm text-text mb-2 leading-snug">
                  {s.title}
                </h3>
                <p className="text-xs text-muted font-light leading-relaxed">
                  {s.desc}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
