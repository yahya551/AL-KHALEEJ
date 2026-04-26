"use client"

import { motion } from "framer-motion"
import { Facebook, Instagram, Twitter, Linkedin, Youtube, Phone, Mail, MapPin } from "lucide-react"

const socialLinks = [
  { name: "فيسبوك", icon: Facebook, href: "https://facebook.com", color: "hover:bg-[#1877F2]" },
  { name: "انستجرام", icon: Instagram, href: "https://instagram.com", color: "hover:bg-[#E4405F]" },
  { name: "تويتر", icon: Twitter, href: "https://twitter.com", color: "hover:bg-[#1DA1F2]" },
  { name: "لينكد إن", icon: Linkedin, href: "https://linkedin.com", color: "hover:bg-[#0A66C2]" },
  { name: "يوتيوب", icon: Youtube, href: "https://youtube.com", color: "hover:bg-[#FF0000]" },
]

const footerLinks = {
  services: [
    { name: "نقل حديد التسليح", href: "#services" },
    { name: "نقل مواد البناء", href: "#services" },
    { name: "نقل الأخشاب", href: "#services" },
    { name: "نقل الحاويات", href: "#services" },
  ],
  company: [
    { name: "من نحن", href: "#about" },
    { name: "خدماتنا", href: "#services" },
    { name: "أسطولنا", href: "#fleet" },
    { name: "تواصل معنا", href: "#contact" },
  ],
}

const contactInfo = [
  { icon: Phone, text: "+966 50 000 0000", href: "tel:+966500000000" },
  { icon: Mail, text: "info@alkhalij.com", href: "mailto:info@alkhalij.com" },
  { icon: MapPin, text: "ميناء دمياط كفر البطيخ راس الخليج", href: "#" },
]

export function Footer() {
  return (
    <footer className="bg-card border-t border-border/50">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                <span className="text-xl font-black text-primary-foreground">AK</span>
              </div>
              <div>
                <h3 className="font-bold text-foreground text-lg">شركة الخليج</h3>
                <p className="text-xs text-primary">للنقل والخدمات اللوجستية</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-5">
              شركة رائدة في مجال خدمات النقل، نقدم حلولاً متكاملة بأعلى معايير الجودة.
            </p>
            
            {/* Social Media Icons */}
            <div className="flex items-center gap-2">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground transition-all duration-300 ${social.color} hover:text-white`}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Services Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-bold text-foreground mb-5 text-base">خدماتنا</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm inline-flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50 group-hover:bg-primary transition-colors" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-bold text-foreground mb-5 text-base">روابط سريعة</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm inline-flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50 group-hover:bg-primary transition-colors" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-bold text-foreground mb-5 text-base">تواصل معنا</h4>
            <ul className="space-y-4">
              {contactInfo.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-3 group"
                  >
                    <span className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <item.icon className="w-4 h-4 text-primary" />
                    </span>
                    <span className="text-sm">{item.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 pt-6 border-t border-border/50"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm text-center sm:text-right">
              © {new Date().getFullYear()} شركة الخليج للنقل. جميع الحقوق محفوظة.
            </p>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">سياسة الخصوصية</a>
              <span className="text-border">|</span>
              <a href="#" className="hover:text-primary transition-colors">الشروط والأحكام</a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
