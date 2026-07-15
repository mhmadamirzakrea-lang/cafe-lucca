import { businessConfig } from '../businessConfig'
import Reveal from './Reveal'
import { featureIcons } from './icons'

export default function Features() {
  const { features } = businessConfig

  return (
    <section id="perks" className="py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-4 rounded-[2rem] bg-cream p-6 shadow-[0_20px_50px_-30px_rgba(46,29,20,0.5)] ring-1 ring-espresso/5 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
          {features.map((feature, i) => {
            const Icon = featureIcons[feature.icon] || featureIcons.fast
            return (
              <Reveal
                key={feature.title}
                delay={i * 0.1}
                className="flex items-center gap-4 rounded-2xl p-4 transition-colors hover:bg-latte/60"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-caramel/12 text-caramel">
                  <Icon className="h-7 w-7" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-espresso">
                    {feature.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-espresso/60">{feature.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
