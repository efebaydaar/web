"use client"

import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Ahmet Yılmaz",
    role: "CEO, TechStart",
    content: "Efe Kaan ile çalışmak muhteşem bir deneyimdi. Projemizi zamanında ve beklentilerimizin üzerinde teslim etti. Teknik bilgisi ve iletişimi mükemmel.",
    rating: 5
  },
  {
    name: "Zeynep Kaya",
    role: "Kurucu, ShopEase",
    content: "E-ticaret sitemizi sıfırdan kurdu. Müşteri deneyimini ön planda tutarak tasarladı. Satışlarımız %200 arttı!",
    rating: 5
  },
  {
    name: "Mehmet Demir",
    role: "CTO, FinanceApp",
    content: "Karmaşık finans projemizde bize çok yardımcı oldu. Güvenlik ve performans konusundaki uzmanlığı projemizi bir üst seviyeye taşıdı.",
    rating: 5
  }
]

export function Testimonials() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Referanslar
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Müşterilerim Ne Diyor?
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Birlikte çalıştığım müşterilerimin geri bildirimleri.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-primary/20 mb-4" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-sm font-semibold text-primary">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
