"use client"

import { 
  Code2, 
  Database, 
  Smartphone, 
  Cloud, 
  Shield, 
  Zap,
  ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const services = [
  {
    icon: Code2,
    title: "Frontend Geliştirme",
    description: "React, Next.js, Vue.js ve modern JavaScript frameworkleri ile kullanıcı dostu, hızlı ve responsive web uygulamaları geliştiriyorum.",
    features: ["React / Next.js", "Vue.js / Nuxt", "TypeScript", "Tailwind CSS"],
    color: "primary"
  },
  {
    icon: Database,
    title: "Backend Geliştirme",
    description: "Node.js, Python, .NET gibi teknolojilerle güvenli, ölçeklenebilir ve yüksek performanslı API ve sunucu sistemleri kuruyorum.",
    features: ["Node.js / Express", "Python / Django", ".NET Core", "GraphQL / REST"],
    color: "accent"
  },
  {
    icon: Smartphone,
    title: "Mobil Uygulama",
    description: "React Native ve Flutter ile hem iOS hem Android platformlarında çalışan native performanslı uygulamalar geliştiriyorum.",
    features: ["React Native", "Flutter", "iOS / Android", "Cross-Platform"],
    color: "primary"
  },
  {
    icon: Cloud,
    title: "Bulut Çözümleri",
    description: "AWS, Google Cloud ve Azure platformlarında uygulamalarınızı güvenli bir şekilde barındırıyor ve yönetiyorum.",
    features: ["AWS", "Google Cloud", "Azure", "DevOps"],
    color: "accent"
  },
  {
    icon: Shield,
    title: "Güvenlik Danışmanlığı",
    description: "Uygulamalarınızın güvenlik açıklarını tespit edip, en iyi güvenlik pratiklerini uygulayarak koruma sağlıyorum.",
    features: ["Güvenlik Auditi", "Penetrasyon Testi", "SSL/TLS", "OWASP"],
    color: "primary"
  },
  {
    icon: Zap,
    title: "Performans Optimizasyonu",
    description: "Yavaş çalışan uygulamalarınızı analiz edip, performans iyileştirmeleri ile hızlandırıyorum.",
    features: ["Kod Optimizasyonu", "Caching", "CDN", "Lazy Loading"],
    color: "accent"
  }
]

export function Services() {
  return (
    <section id="hizmetler" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Hizmetlerim
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Size Nasıl Yardımcı Olabilirim?
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Yazılım geliştirme sürecinizin her aşamasında yanınızdayım. 
            Fikir aşamasından canlıya almaya kadar profesyonel destek sunuyorum.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl ${service.color === 'primary' ? 'bg-primary/10' : 'bg-accent/10'} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <service.icon className={`w-7 h-7 ${service.color === 'primary' ? 'text-primary' : 'text-accent'}`} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">{service.description}</p>

              {/* Features */}
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* Hover Arrow */}
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight className="w-5 h-5 text-primary" />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button size="lg" asChild>
            <Link href="#iletisim">
              Tüm Hizmetler Hakkında Bilgi Alın
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
