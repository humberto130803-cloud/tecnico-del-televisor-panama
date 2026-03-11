import { motion } from 'framer-motion'
import { MdStar, MdStarHalf, MdStarOutline } from 'react-icons/md'
import { FaGoogle } from 'react-icons/fa'
import siteConfig from '../siteConfig'

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <MdStar
          key={i}
          className={`text-sm ${i <= rating ? 'text-yellow-400' : 'text-gray-200'}`}
        />
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="resenas" className="bg-white py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block font-mono text-xs tracking-widest uppercase text-primary mb-4"
          >
            — Reseñas
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-light text-3xl md:text-4xl text-text leading-tight"
          >
            Lo que dicen{' '}
            <span className="font-semibold">nuestros clientes</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 h-px w-16 bg-primary origin-left"
          />
        </div>

        {/* Google Rating Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center gap-4 mb-10 p-5 bg-surface rounded-2xl border border-border"
        >
          <FaGoogle className="text-[#4285F4] text-2xl flex-shrink-0" />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono font-bold text-xl text-text">{siteConfig.business.rating}</span>
              <StarRating rating={4} />
            </div>
            <p className="text-xs text-muted font-light">Calificación en Google Business</p>
          </div>
        </motion.div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {siteConfig.reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-surface border border-border rounded-2xl p-6 flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-heading font-semibold text-sm text-text">{r.name}</p>
                  <p className="text-xs text-muted font-light mt-0.5">{r.badge}</p>
                </div>
                <FaGoogle className="text-[#4285F4] text-sm flex-shrink-0 mt-0.5" />
              </div>
              <StarRating rating={r.rating} />
              <p className="text-sm text-muted font-light leading-relaxed flex-1">
                "{r.comment}"
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 text-xs text-muted/60 font-light text-center"
        >
          * Reseñas recopiladas de Google Business. Los comentarios de texto son representativos.
        </motion.p>
      </div>
    </section>
  )
}
