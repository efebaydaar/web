"use client"

import Link from "next/link"
import { Code2, Heart } from "lucide-react"

const footerLinks = {
  hizmetler: [
    { label: "Frontend Geliştirme", href: "#hizmetler" },
    { label: "Backend Geliştirme", href: "#hizmetler" },
    { label: "Mobil Uygulama", href: "#hizmetler" },
    { label: "Danışmanlık", href: "#hizmetler" },
  ],
  hakkimda: [
    { label: "Hakkımda", href: "#hakkimda" },
    { label: "Projelerim", href: "#projeler" },
    { label: "Teknolojiler", href: "#teknolojiler" },
    { label: "İletişim", href: "#iletisim" },
  ],
  iletisim: [
    { label: "info@efekaan.dev", href: "mailto:info@efekaan.dev" },
    { label: "LinkedIn", href: "#" },
    { label: "GitHub", href: "#" },
    { label: "Twitter", href: "#" },
  ]
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4">
        {/* Main Footer */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Code2 className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground">
                EKB<span className="text-primary">.</span>dev
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Fikirlerinizi teknoloji ile hayata geçiren yazılım mühendisi.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Hizmetler</h4>
            <ul className="space-y-2">
              {footerLinks.hizmetler.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Keşfet</h4>
            <ul className="space-y-2">
              {footerLinks.hakkimda.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">İletişim</h4>
            <ul className="space-y-2">
              {footerLinks.iletisim.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Efe Kaan BAYDAR. Tüm hakları saklıdır.
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            <Heart className="w-4 h-4 text-red-500" /> ile İstanbul&apos;dan yapıldı
          </p>
        </div>
      </div>
    </footer>
  )
}
