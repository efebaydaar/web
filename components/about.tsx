"use client"

import { CheckCircle2, Award, Users, Clock } from "lucide-react"

const stats = [
  { icon: Award, value: "5+", label: "Yıllık Deneyim" },
  { icon: Users, value: "50+", label: "Mutlu Müşteri" },
  { icon: Clock, value: "100+", label: "Tamamlanan Proje" },
]

const highlights = [
  "Full-stack web uygulama geliştirme",
  "Mobil uygulama geliştirme (iOS & Android)",
  "API tasarımı ve entegrasyonu",
  "Veritabanı mimarisi ve optimizasyonu",
  "Cloud altyapı yönetimi",
  "Teknik danışmanlık ve mentörlük"
]

export function About() {
  return (
    <section id="hakkimda" className="py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Side - Image & Stats */}
          <div className="relative">
            {/* Profile Image Container */}
            <div className="relative w-full max-w-md mx-auto lg:mx-0">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 via-accent/10 to-primary/5 p-1">
                <div className="w-full h-full rounded-3xl bg-card flex items-center justify-center border border-border overflow-hidden">
                  {/* Placeholder for profile image */}
                  <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-32 h-32 rounded-full bg-primary/20 mx-auto mb-4 flex items-center justify-center">
                        <span className="text-5xl font-bold text-primary">EK</span>
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">Efe Kaan BAYDAR</h3>
                      <p className="text-muted-foreground">Bilgisayar Mühendisi</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -bottom-6 -right-6 p-4 rounded-2xl bg-card border border-border shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Müsait</p>
                    <p className="text-xs text-muted-foreground">Yeni projeler için</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-4 rounded-2xl bg-secondary/50">
                  <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Content */}
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Hakkımda
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Teknoloji Tutkunu Bir Mühendis
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
              <p>
                Merhaba! Ben <span className="font-semibold text-foreground">Efe Kaan BAYDAR</span>. 
                Bilgisayar Mühendisliği mezunu olarak yazılım dünyasında frontend, backend 
                ve mobil geliştirme alanlarında kapsamlı deneyime sahibim.
              </p>
              <p>
                Kariyerim boyunca farklı sektörlerde birçok projeye imza attım. 
                Her projede kullanıcı deneyimini ön planda tutarak, modern ve sürdürülebilir 
                çözümler üretmeyi hedefliyorum.
              </p>
              <p>
                Amacım, teknoloji ile fikirlerinizi gerçeğe dönüştürmek ve işletmenizi 
                dijital dünyada bir adım öne taşımaktır.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
