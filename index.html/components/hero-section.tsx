"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowDown, Truck, Shield, Clock, Anchor } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useRef } from "react"

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/hero-bg.jpg"
          alt="ميناء شحن"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        {/* Dark Overlay with Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-transparent to-background/90" />
      </motion.div>

      {/* Floating Elements - Port/Shipping Theme */}
      <motion.div
        className="absolute top-32 left-[5%] z-10 hidden lg:block"
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="bg-card/80 backdrop-blur-md p-4 rounded-2xl border border-border/50 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
              <Anchor className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">شحنات اليوم</p>
              <p className="text-xl font-bold text-foreground">+127</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute top-48 right-[8%] z-10 hidden lg:block"
        animate={{ 
          y: [0, 15, 0],
          rotate: [0, -3, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <div className="bg-card/80 backdrop-blur-md p-4 rounded-2xl border border-border/50 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
              <Truck className="w-6 h-6 text-green-500" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">شاحنات نشطة</p>
              <p className="text-xl font-bold text-foreground">48</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-48 left-[10%] z-10 hidden lg:block"
        animate={{ 
          y: [0, -15, 0],
          x: [0, 10, 0]
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <div className="bg-primary/90 backdrop-blur-md p-4 rounded-2xl shadow-2xl shadow-primary/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-white/80">نسبة الأمان</p>
              <p className="text-lg font-bold text-white">99.9%</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <motion.div style={{ opacity }} className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          {/* Logo & Company Name */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-4 mb-6">
              {/* AK Logo */}
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/30">
                  <span className="text-3xl md:text-4xl font-black text-primary-foreground tracking-tight">AK</span>
                </div>
                <div className="absolute -inset-1 bg-primary/20 rounded-2xl blur-lg -z-10" />
              </motion.div>
              
              <div className="h-16 w-px bg-gradient-to-b from-transparent via-primary/50 to-transparent" />
              
              <div className="text-right">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">شركة الخليج</h2>
                <p className="text-primary font-medium text-sm md:text-base">للنقل والخدمات اللوجستية</p>
              </div>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-4xl md:text-6xl lg:text-7xl font-black text-foreground mb-6 leading-tight text-balance"
          >
            نبني <span className="text-primary">المستقبل</span>
            <br />
            <span className="text-muted-foreground">وننقل أحلامكم بقوة</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            متخصصون في نقل الأحمال الثقيلة والحاويات بأسطول حديث من الشاحنات والمعدات المتطورة
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-bold rounded-xl shadow-xl shadow-primary/30 transition-all hover:shadow-2xl hover:shadow-primary/40 hover:-translate-y-1"
            >
              اطلب عرض سعر
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary px-8 py-6 text-lg font-bold rounded-xl transition-all backdrop-blur-sm"
            >
              شاهد أسطولنا
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            className="grid grid-cols-3 gap-8 max-w-3xl mx-auto"
          >
            {[
              { icon: Truck, value: "+5000", label: "عملية نقل ناجحة" },
              { icon: Shield, value: "100%", label: "ضمان السلامة" },
              { icon: Clock, value: "24/7", label: "خدمة متواصلة" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-card/80 backdrop-blur-sm rounded-xl mb-3 group-hover:bg-primary/20 transition-colors border border-border/50">
                  <stat.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="text-2xl md:text-3xl font-black text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <span className="text-sm">اكتشف المزيد</span>
            <ArrowDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
