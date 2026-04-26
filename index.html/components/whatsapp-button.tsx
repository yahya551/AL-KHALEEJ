"use client"

import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"

export function WhatsAppButton() {
  const phoneNumber = "01097938481" // استبدل برقم الواتساب الخاص بك
  const welcomeMessage = "مرحباً، أنا مهتم بخدمات شركة الخليج للنقل. أرجو التواصل معي."
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(welcomeMessage)}`

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 left-6 z-50 flex items-center gap-3 bg-primary text-primary-foreground px-5 py-4 rounded-full shadow-2xl hover:shadow-primary/40 transition-shadow cursor-pointer group"
    >
      {/* Pulse Animation */}
      <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-30" />
      
      {/* Icon */}
      <motion.div
        animate={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
      >
        <MessageCircle className="w-7 h-7 fill-white" />
      </motion.div>
      
      {/* Text - Shows on hover */}
      <span className="hidden md:block text-sm font-bold whitespace-nowrap">
        تواصل معنا
      </span>
    </motion.a>
  )
}
