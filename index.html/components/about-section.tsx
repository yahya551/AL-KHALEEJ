"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { CheckCircle2, Award, Users, TrendingUp, MapPin } from "lucide-react"
import Image from "next/image"
import { useRef } from "react"

const features = [
  "فريق محترف ومدرب على أعلى المستويات",
  "أسطول حديث من الشاحنات المجهزة",
  "تأمين شامل على جميع عمليات النقل",
  "أسعار تنافسية وشفافة بدون رسوم مخفية",
  "خدمة عملاء متاحة على مدار الساعة",
  "تتبع الشحنات لحظة بلحظة",
]

const stats = [
  { icon: Award, value: "+30", label: "سنة خبرة", color: "bg-primary" },
  { icon: Users, value: "+100", label: "موظف محترف", color: "bg-blue-500" },
  { icon: TrendingUp, value: "+5000", label: "عملية ناجحة", color: "bg-green-500" },
  { icon: MapPin, value: "+20", label: "مدينة نغطيها", color: "bg-amber-500" },
]

export function AboutSection() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])

  return (
    <section ref={containerRef} className="py-24 relative overflow-hidden" id="about">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative">
              {/* Main Image */}
              <motion.div 
                style={{ y: imageY }}
                className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl"
              >
                <Image
                  src="/images/trucks-fleet.jpg"
                  alt="أسطول شاحنات شركة الخليج"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              </motion.div>

              {/* Secondary Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute -bottom-8 -left-8 w-48 h-48 rounded-2xl overflow-hidden border-4 border-background shadow-2xl hidden md:block"
              >
                <Image
                  src="/images/containers.jpg"
                  alt="حاويات الشحن"
                  fill
                  className="object-cover"
                />
              </motion.div>

              {/* Experience Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -top-6 -right-6 bg-primary text-primary-foreground px-6 py-4 rounded-2xl shadow-xl shadow-primary/30"
              >
                <div className="text-4xl font-black">+15</div>
                <div className="text-sm font-medium opacity-90">عام من الخبرة</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary text-sm font-bold rounded-full mb-4 border border-primary/20">
              <Award className="w-4 h-4" />
              من نحن
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-foreground mb-6 leading-tight text-balance">
              شريكك الموثوق في
              <br />
              <span className="text-primary">عالم النقل</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              شركة الخليج للنقل هي واحدة من أبرز الشركات الرائدة في مجال نقل حديد التسليح ومواد البناء والحاويات. نمتلك أسطولاً حديثاً من الشاحنات الثقيلة وفريقاً محترفاً يضمن وصول شحناتكم بأمان تام.
            </p>
            
            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-3 group"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary/20 transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="bg-card border border-border/50 rounded-xl p-4 text-center group hover:border-primary/30 transition-colors"
                >
                  <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center mx-auto mb-2 shadow-lg`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-2xl font-black text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
