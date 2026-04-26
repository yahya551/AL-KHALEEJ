"use client"

import { motion } from "framer-motion"
import { Truck, Package, Container, Building2, TreeDeciduous, Boxes } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

const services = [
  {
    icon: Building2,
    title: "نقل حديد التسليح",
    description: "نقل آمن ومتخصص لحديد التسليح بجميع أحجامه وأوزانه مع ضمان السلامة",
    image: "/images/construction-materials.jpg"
  },
  {
    icon: Boxes,
    title: "نقل مواد البناء",
    description: "خدمات نقل شاملة لجميع مواد البناء من الأسمنت والطوب والرمل وغيرها",
    image: "/images/construction-materials.jpg"
  },
  {
    icon: TreeDeciduous,
    title: "نقل الأخشاب",
    description: "نقل احترافي للأخشاب بمختلف أنواعها وأحجامها مع تغليف وحماية كاملة",
    image: "/images/trucks-fleet.jpg"
  },
  {
    icon: Container,
    title: "نقل الحاويات",
    description: "أسطول متخصص في نقل الحاويات البحرية والبرية بكفاءة عالية",
    image: "/images/containers.jpg"
  },
  {
    icon: Truck,
    title: "النقل الثقيل",
    description: "معدات وشاحنات ثقيلة لنقل البضائع كبيرة الحجم والمعدات الصناعية",
    image: "/images/trucks-fleet.jpg"
  },
  {
    icon: Package,
    title: "التغليف والتأمين",
    description: "خدمات تغليف متخصصة وتأمين شامل على جميع الشحنات",
    image: "/images/containers.jpg"
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
}

export function ServicesSection() {
  return (
    <section className="py-24 relative overflow-hidden" id="services">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary text-sm font-bold rounded-full mb-4 border border-primary/20"
          >
            <Truck className="w-4 h-4" />
            خدماتنا المتخصصة
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4 text-balance">
            حلول <span className="text-primary">النقل</span> الشاملة
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            متخصصون في نقل حديد التسليح ومواد البناء والأخشاب والحاويات بأعلى معايير الجودة والأمان
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="group bg-card border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 overflow-hidden h-full">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className="absolute bottom-4 right-4 w-14 h-14 bg-primary rounded-xl flex items-center justify-center shadow-xl shadow-primary/30"
                  >
                    <service.icon className="w-7 h-7 text-primary-foreground" />
                  </motion.div>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
                <div className="h-1 w-0 bg-gradient-to-r from-primary to-primary/50 group-hover:w-full transition-all duration-500" />
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-4 bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl p-6">
            <div className="text-right">
              <p className="text-foreground font-bold">هل تحتاج خدمة مخصصة؟</p>
              <p className="text-muted-foreground text-sm">تواصل معنا للحصول على عرض سعر مخصص</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-shadow"
            >
              تواصل الآن
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
