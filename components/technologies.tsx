"use client"

const technologies = {
  frontend: [
    { name: "React", level: 95 },
    { name: "Next.js", level: 90 },
    { name: "Vue.js", level: 85 },
    { name: "TypeScript", level: 90 },
    { name: "Tailwind CSS", level: 95 },
  ],
  backend: [
    { name: "Node.js", level: 90 },
    { name: "Python", level: 85 },
    { name: ".NET Core", level: 80 },
    { name: "PostgreSQL", level: 85 },
    { name: "MongoDB", level: 80 },
  ],
  mobile: [
    { name: "React Native", level: 85 },
    { name: "Flutter", level: 75 },
    { name: "Swift", level: 70 },
    { name: "Kotlin", level: 70 },
  ],
  tools: [
    { name: "Git", level: 95 },
    { name: "Docker", level: 85 },
    { name: "AWS", level: 80 },
    { name: "Figma", level: 75 },
  ]
}

const techLogos = [
  "React", "Next.js", "Vue.js", "Node.js", "Python", "TypeScript",
  "PostgreSQL", "MongoDB", "Docker", "AWS", "Git", "Figma"
]

export function Technologies() {
  return (
    <section id="teknolojiler" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Teknoloji Stack
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Kullandığım Teknolojiler
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Modern ve güncel teknolojiler kullanarak projelerinizi en iyi şekilde hayata geçiriyorum.
          </p>
        </div>

        {/* Tech Logos Marquee */}
        <div className="relative overflow-hidden mb-16">
          <div className="flex gap-8 animate-marquee">
            {[...techLogos, ...techLogos].map((tech, index) => (
              <div
                key={index}
                className="flex-shrink-0 px-6 py-3 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
              >
                <span className="text-sm font-medium text-foreground whitespace-nowrap">{tech}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Frontend */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-primary" />
              Frontend
            </h3>
            <div className="space-y-4">
              {technologies.frontend.map((tech, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-foreground">{tech.name}</span>
                    <span className="text-muted-foreground">{tech.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-primary transition-all duration-1000"
                      style={{ width: `${tech.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Backend */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-accent" />
              Backend
            </h3>
            <div className="space-y-4">
              {technologies.backend.map((tech, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-foreground">{tech.name}</span>
                    <span className="text-muted-foreground">{tech.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-accent transition-all duration-1000"
                      style={{ width: `${tech.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-primary" />
              Mobile
            </h3>
            <div className="space-y-4">
              {technologies.mobile.map((tech, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-foreground">{tech.name}</span>
                    <span className="text-muted-foreground">{tech.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-primary transition-all duration-1000"
                      style={{ width: `${tech.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-accent" />
              Araçlar
            </h3>
            <div className="space-y-4">
              {technologies.tools.map((tech, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-foreground">{tech.name}</span>
                    <span className="text-muted-foreground">{tech.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-accent transition-all duration-1000"
                      style={{ width: `${tech.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </section>
  )
}
