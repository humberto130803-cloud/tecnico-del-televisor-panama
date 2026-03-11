import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MdAdd, MdRemove } from 'react-icons/md'
import siteConfig from '../siteConfig'

function FAQItem({ item, index, open, onToggle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="border-b border-border last:border-0"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-start gap-4 py-5 text-left group"
      >
        <span className="font-mono text-xs text-primary/60 mt-1 flex-shrink-0 w-6">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="flex-1 font-heading font-medium text-sm text-text group-hover:text-primary transition-colors duration-200 leading-relaxed">
          {item.q}
        </span>
        <div className="flex-shrink-0 w-7 h-7 rounded-full border border-border flex items-center justify-center mt-0.5 group-hover:border-primary group-hover:bg-primary/5 transition-all duration-200">
          {open
            ? <MdRemove className="text-primary text-base" />
            : <MdAdd className="text-muted text-base group-hover:text-primary transition-colors" />
          }
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="pb-5 pl-10 text-sm text-muted font-light leading-relaxed">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="bg-white py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block font-mono text-xs tracking-widest uppercase text-primary mb-4"
          >
            — Preguntas frecuentes
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-light text-3xl md:text-4xl text-text leading-tight"
          >
            ¿Tienes <span className="font-semibold">dudas</span>?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 text-sm text-muted font-light"
          >
            Aquí respondemos las preguntas más comunes de nuestros clientes.
          </motion.p>
        </div>

        {/* FAQ List */}
        <div className="bg-surface rounded-2xl border border-border px-6">
          {siteConfig.faq.map((item, i) => (
            <FAQItem
              key={item.q}
              item={item}
              index={i}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
