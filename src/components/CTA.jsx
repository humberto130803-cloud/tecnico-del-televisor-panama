import { motion } from 'framer-motion'
import { MdArrowForward, MdTv } from 'react-icons/md'

export default function CTA() {
  return (
    <section id="contacto" className="relative py-20 md:py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background */}
      <div className="absolute inset-0 bg-primary" />

      {/* Circuit grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Decorative circles */}
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5" />
      <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-white/5" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-8"
        >
          <MdTv className="text-white text-3xl" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-heading font-light text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-5"
        >
          ¿Tu televisor necesita
          <br />
          <span className="font-semibold">reparación</span>?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-white/70 font-light text-base md:text-lg mb-10 max-w-xl mx-auto"
        >
          Visítanos en Av. 7 B Nte., Panamá. Nuestros técnicos especializados están listos para ayudarte.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#ubicacion"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-primary font-semibold text-sm rounded-xl hover:bg-gray-50 transition-all duration-200 hover:shadow-xl hover:shadow-black/10 hover:-translate-y-0.5"
          >
            Cómo Llegar
            <MdArrowForward className="text-base" />
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/10 border border-white/25 text-white font-medium text-sm rounded-xl hover:bg-white/20 transition-all duration-200"
          >
            Ver Servicios
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-10 font-mono text-white/40 text-xs"
        >
          Número de WhatsApp próximamente disponible
        </motion.p>
      </div>
    </section>
  )
}
