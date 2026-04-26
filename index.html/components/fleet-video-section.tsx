"use client"

import { motion } from "framer-motion"
import { Play, Pause, Volume2, VolumeX, Maximize, Truck } from "lucide-react"
import { useState, useRef } from "react"

export function FleetVideoSection() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen()
      } else {
        videoRef.current.requestFullscreen()
      }
    }
  }

  const fleetStats = [
    { number: "50+", label: "شاحنة نقل ثقيل" },
    { number: "30+", label: "شاحنة حاويات" },
    { number: "20+", label: "ونش رفع" },
    { number: "100+", label: "سائق محترف" },
  ]

  return (
    <section className="py-20 md:py-32 bg-secondary/30 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 border border-primary rounded-full" />
        <div className="absolute bottom-20 left-20 w-64 h-64 border border-primary rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
            <Truck className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm font-medium">أسطولنا</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4 text-balance">
            أسطول <span className="text-primary">شاحناتنا</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            نمتلك أسطولاً حديثاً ومتنوعاً من الشاحنات والمعدات الثقيلة لتلبية جميع احتياجات النقل
          </p>
        </motion.div>

        {/* Video Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto mb-16"
        >
          {/* Video Frame */}
          <div className="relative rounded-2xl overflow-hidden border-2 border-primary/20 shadow-2xl shadow-primary/10">
            <div className="aspect-video relative">
              {/* Video Element */}
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                muted={isMuted}
                loop
                playsInline
                poster="/images/trucks-fleet.jpg"
              >
                <source src="/fleet-video.mp4" type="video/mp4" />
                متصفحك لا يدعم تشغيل الفيديو
              </video>

              {/* Overlay when not playing */}
              {!isPlaying && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center"
                >
                  <div className="text-center">
                    <motion.button
                      onClick={togglePlay}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-24 h-24 rounded-full bg-primary text-primary-foreground flex items-center justify-center mb-4 mx-auto shadow-lg shadow-primary/30"
                    >
                      <Play className="w-10 h-10 mr-[-4px]" fill="currentColor" />
                    </motion.button>
                    <p className="text-foreground font-bold text-xl">شاهد أسطولنا</p>
                    <p className="text-muted-foreground text-sm">اضغط لتشغيل الفيديو</p>
                  </div>
                </motion.div>
              )}

              {/* Video Controls */}
              {isPlaying && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/90 to-transparent p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={togglePlay}
                        className="w-12 h-12 rounded-full bg-primary/20 hover:bg-primary/30 text-foreground flex items-center justify-center transition-colors"
                      >
                        {isPlaying ? (
                          <Pause className="w-5 h-5" />
                        ) : (
                          <Play className="w-5 h-5" fill="currentColor" />
                        )}
                      </button>
                      <button
                        onClick={toggleMute}
                        className="w-12 h-12 rounded-full bg-primary/20 hover:bg-primary/30 text-foreground flex items-center justify-center transition-colors"
                      >
                        {isMuted ? (
                          <VolumeX className="w-5 h-5" />
                        ) : (
                          <Volume2 className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                    <button
                      onClick={toggleFullscreen}
                      className="w-12 h-12 rounded-full bg-primary/20 hover:bg-primary/30 text-foreground flex items-center justify-center transition-colors"
                    >
                      <Maximize className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Decorative corners */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-primary rounded-tl-2xl" />
            <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-primary rounded-tr-2xl" />
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-primary rounded-bl-2xl" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-primary rounded-br-2xl" />
          </div>
        </motion.div>

        {/* Fleet Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {fleetStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-6 rounded-2xl bg-card/50 border border-border hover:border-primary/50 transition-colors"
            >
              <div className="text-4xl md:text-5xl font-black text-primary mb-2">
                {stat.number}
              </div>
              <div className="text-muted-foreground text-sm font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
