import { motion } from 'framer-motion'
import { MdStar, MdKeyboardArrowDown } from 'react-icons/md'
import siteConfig from '../siteConfig'

const HERO_IMG = 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex flex-col items-center justify-center overflow-hidden isolate"
      style={{
        minHeight: '100dvh',
        WebkitTransform: 'translateZ(0)',
      }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#111827]/95 via-[#111827]/85 to-[#1A6EFF]/20" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(26,110,255,0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(26,110,255,0.8) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-24 pb-16">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-white/10 border border-white/15 backdrop-blur-sm text-white/80 text-xs font-mono tracking-widest uppercase px-4 py-2 rounded-full mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Servicio Técnico Especializado · Panamá
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading font-light text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-tight tracking-tight mb-6"
        >
          Expertos en{' '}
          <span className="font-semibold text-primary">Reparación</span>
          <br />
          de Televisores
          <br />
          <span className="font-light text-white/70">en Panamá</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-white/60 text-base sm:text-lg font-light max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {siteConfig.business.subtagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 justify-center mb-14"
        >
          <a
            href="#servicios"
            className="px-7 py-3.5 bg-primary text-white font-semibold text-sm rounded-xl hover:bg-blue-700 transition-all duration-200 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5"
          >
            Ver Servicios
          </a>
          <a
            href="#ubicacion"
            className="px-7 py-3.5 bg-white/10 border border-white/20 text-white font-medium text-sm rounded-xl backdrop-blur-sm hover:bg-white/20 transition-all duration-200"
          >
            Cómo Llegar
          </a>
        </motion.div>

        {/* Google rating badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="inline-flex items-center gap-3 bg-white/8 border border-white/10 backdrop-blur-sm rounded-2xl px-5 py-3"
        >
          <div className="flex gap-0.5">
            {[1, 2, 3, 4].map((i) => (
              <MdStar key={i} className="text-yellow-400 text-base" />
            ))}
            <MdStar className="text-yellow-400/40 text-base" />
          </div>
          <span className="font-mono text-white font-medium text-sm">
            {siteConfig.business.rating}
          </span>
          <span className="text-white/40 text-xs">|</span>
          <span className="text-white/60 text-xs font-light">Calificación en Google</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <MdKeyboardArrowDown className="text-white/30 text-2xl" />
        </motion.div>
      </motion.div>
    </section>
  )
}
