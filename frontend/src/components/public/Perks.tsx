import { PERKS } from '@/constants/perks'

export default function Perks() {
  return (
    <section className="py-20 bg-white" id="perks">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">

        <h2 className="text-center font-extrabold text-display-lg-mobile md:text-display-lg text-primary mb-12">
          What are the perks?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PERKS.map(perk => (
            <div
              key={perk.id}
              className="bg-[#FDE8E4] rounded-[1.5rem] p-8"
            >
              {/* Orange circle icon */}
              <div className="w-16 h-16 bg-[#E84E2A] rounded-full flex items-center justify-center mb-6">
                <span
                  className="material-symbols-outlined text-white text-3xl"
                  style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}
                >
                  {perk.icon}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-headline-md text-headline-md text-on-surface font-bold mb-4">
                {perk.title}
              </h3>

              {/* Bullet points */}
              <ul className="space-y-2">
                {perk.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2 text-[#E84E2A] font-body-md text-body-md">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-[#E84E2A] shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}