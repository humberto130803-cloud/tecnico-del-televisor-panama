import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function WhatsAppButton() {
  // WhatsApp number not available yet — button shows informational tooltip
  const whatsappUrl = siteConfig.business.whatsapp
    ? `https://wa.me/507${siteConfig.business.whatsapp}?text=Hola,%20me%20gustar%C3%ADa%20consultar%20sobre%20reparaci%C3%B3n%20de%20mi%20televisor.`
    : '#contacto'

  return (
    <motion.a
      href={whatsappUrl}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 1.5 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full shadow-lg shadow-green-500/30 flex items-center justify-center hover:shadow-xl hover:shadow-green-500/40 transition-shadow duration-200"
      aria-label="WhatsApp"
      title="Contáctanos por WhatsApp"
    >
      <FaWhatsapp className="text-white text-2xl" />

      {/* Pulse ring */}
      <motion.span
        animate={{ scale: [1, 1.5, 1.5], opacity: [0.5, 0, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute inset-0 rounded-full bg-[#25D366]"
      />
    </motion.a>
  )
}
