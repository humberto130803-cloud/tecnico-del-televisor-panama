import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function TrustBar() {
  return (
    <section className="bg-white border-b border-border">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-border">
          {siteConfig.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center px-4"
            >
              <span className={`text-2xl md:text-3xl font-bold text-primary leading-none mb-1 ${stat.mono ? 'font-mono' : 'font-heading'}`}>
                {stat.value}
              </span>
              <span className="text-xs text-muted font-light leading-tight">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
