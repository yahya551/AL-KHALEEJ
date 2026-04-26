"use client"

import { motion } from "framer-motion"
import { Star, Quote, MessageSquare } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

const testimonials = [
  {
    name: "احمد سعد",
    role: "مدير شركة مقاولات",
    company: "شركة الراشد للمقاولات",
    content: "تعاملنا مع شركة الخليج لنقل حديد التسليح لمشاريعنا الضخمة، وكانت التجربة ممتازة. التزام تام بالمواعيد وحرص على سلامة الشحنات.",
    rating: 5,
    image: "/images/client-1.jpg"
  },
  {
    name: "محسن بلال",
    role: "صاحب مصنع أخشاب",
    company: "مصنع العتيبي للأخشاب",
    content: "نقلنا كميات كبيرة من الأخشاب عبر شركة الخليج، والفريق كان محترفاً جداً في التعامل مع البضائع الحساسة. خدمة ممتازة.",
    rating: 5,
    image: "/images/client-2.jpg"
  },
  {
    name: "وحيد بلال",
    role: "مدير لوجستي",
    company: "شركة البناء الحديث",
    content: "أفضل شركة نقل حاويات تعاملت معها. أسطولهم حديث وسائقيهم محترفون. أنصح بهم بشدة لأي شركة تبحث عن شريك نقل موثوق.",
    rating: 5,
    image: "/images/client-3.jpg"
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 relative overflow-hidden" id="testimonials">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-background to-background" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary text-sm font-bold rounded-full mb-4 border border-primary/20">
            <MessageSquare className="w-4 h-4" />
            آراء العملاء
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4 text-balance">
            ثقة <span className="text-primary">عملائنا</span> شهادة نجاحنا
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            نفتخر بثقة عملائنا من كبرى الشركات والمصانع في المنطقة
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <Card className="h-full bg-card border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 group overflow-hidden">
                <CardContent className="p-8">
                  {/* Quote Icon */}
                  <div className="relative mb-6">
                    <Quote className="w-12 h-12 text-primary/20 absolute -top-2 -right-2" />
                  </div>
                  
                  {/* Content */}
                  <p className="text-foreground leading-relaxed mb-6 text-lg relative z-10">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>
                  
                  {/* Author */}
                  <div className="flex items-center gap-4 pt-6 border-t border-border/50">
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden border-2 border-primary/20">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground text-lg">{testimonial.name}</h4>
                      <p className="text-sm text-primary font-medium">{testimonial.role}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.company}</p>
                    </div>
                  </div>
                </CardContent>
                
                {/* Bottom accent */}
                <div className="h-1 w-0 bg-gradient-to-r from-primary to-primary/50 group-hover:w-full transition-all duration-500" />
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-wrap justify-center items-center gap-8 bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl px-8 py-6">
            <div className="text-center">
              <div className="text-3xl font-black text-primary">+500</div>
              <div className="text-sm text-muted-foreground">عميل راضي</div>
            </div>
            <div className="w-px h-12 bg-border/50 hidden sm:block" />
            <div className="text-center">
              <div className="text-3xl font-black text-primary">4.9</div>
              <div className="text-sm text-muted-foreground">تقييم العملاء</div>
            </div>
            <div className="w-px h-12 bg-border/50 hidden sm:block" />
            <div className="text-center">
              <div className="text-3xl font-black text-primary">99%</div>
              <div className="text-sm text-muted-foreground">نسبة الرضا</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
