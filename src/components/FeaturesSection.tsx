import { featuresSection } from '@/data/content'
import { Zap, Globe, Users, Settings } from 'lucide-react'

const icons = [Zap, Globe, Users, Settings]

export function FeaturesSection() {
  return (
    <section className="relative px-6 py-24" id="features">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground sm:text-4xl">
            {featuresSection.titleEn}
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground">
            {featuresSection.title}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {featuresSection.items.map((item, i) => {
            const Icon = icons[i % icons.length]
            return (
              <div
                key={item.titleEn}
                className="flex gap-4 rounded-2xl bg-white/5 p-6 backdrop-blur-sm ring-1 ring-white/10 transition-all hover:bg-white/10 hover:ring-purple-500/30"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 text-purple-400">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="mb-1 font-semibold text-foreground">
                    {item.titleEn}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.descriptionEn}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
