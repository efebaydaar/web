"use client"

import { ExternalLink, Github, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const projects = [
  {
    title: "E-Ticaret Platformu",
    description: "Modern bir e-ticaret platformu. Ödeme entegrasyonu, stok yönetimi ve analitik dashboard içerir.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
    image: "/projects/ecommerce.jpg",
    color: "from-blue-500/20 to-purple-500/20"
  },
  {
    title: "Sağlık Takip Uygulaması",
    description: "Kullanıcıların sağlık verilerini takip edebileceği mobil uygulama. iOS ve Android desteği.",
    tags: ["React Native", "Firebase", "HealthKit"],
    image: "/projects/health.jpg",
    color: "from-green-500/20 to-teal-500/20"
  },
  {
    title: "Proje Yönetim Sistemi",
    description: "Ekip yönetimi, görev takibi ve zaman yönetimi özellikleri içeren kurumsal çözüm.",
    tags: ["Vue.js", "Django", "Redis", "WebSocket"],
    image: "/projects/project-management.jpg",
    color: "from-orange-500/20 to-red-500/20"
  },
  {
    title: "Finans Dashboard",
    description: "Gerçek zamanlı finansal veri görselleştirme ve analiz platformu.",
    tags: ["React", "D3.js", "Python", "AWS"],
    image: "/projects/finance.jpg",
    color: "from-purple-500/20 to-pink-500/20"
  }
]

export function Projects() {
  return (
    <section id="projeler" className="py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Portföy
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Öne Çıkan Projelerim
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Farklı sektörlerden müşterilerim için geliştirdiğim bazı projeler.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative rounded-2xl bg-card border border-border overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
            >
              {/* Project Image */}
              <div className={`aspect-video bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-2xl bg-card/80 backdrop-blur flex items-center justify-center">
                    <span className="text-3xl font-bold text-foreground">{index + 1}</span>
                  </div>
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-foreground/80 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="w-12 h-12 rounded-full bg-card flex items-center justify-center hover:scale-110 transition-transform">
                    <ExternalLink className="w-5 h-5 text-foreground" />
                  </button>
                  <button className="w-12 h-12 rounded-full bg-card flex items-center justify-center hover:scale-110 transition-transform">
                    <Github className="w-5 h-5 text-foreground" />
                  </button>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link href="#iletisim">
              Tüm Projelerimi Görmek İster Misiniz?
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
