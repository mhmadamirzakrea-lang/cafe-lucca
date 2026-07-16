import { businessConfig } from '../businessConfig'
import Reveal from './Reveal'
import { featureIcons } from './icons'

export default function Features() {
  const { features } = businessConfig

  return (
    // slightly deeper band than the surrounding sections
    <section id="perks" className="bg-coffee-brown py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => {
            const Icon = featureIcons[feature.icon] || featureIcons.fast
            return (
              <Reveal
                key={feature.title}
                delay={i * 0.1}
                className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-caramel/60 text-caramel">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-cream">
                    {feature.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-cream-muted">{feature.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
