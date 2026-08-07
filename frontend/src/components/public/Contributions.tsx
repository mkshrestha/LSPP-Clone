const CONTRIBUTIONS = [
  {
    icon: 'front_hand',
    title: 'Learn, lead, grow with us',
    bullets: [
      'Build tech communities by bringing your peers together',
      'Host regular workshops and events focused on accelerating skill building',
      'Learn and develop design, technology, and business skills from industry professionals',
    ],
  },
  {
    icon: 'workspace_premium',
    title: 'Make a difference',
    bullets: [
      'Close the gap between industry and academia by taking charge of your learning',
      'Take new learnings to build solutions for real life problems',
      'Strengthen your own skill set while building future leaders',
    ],
  },
]

export default function Contributions() {
  return (
    <section className="py-24 bg-white" id="contributions">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">

        <h2 className="text-center font-extrabold text-display-lg-mobile md:text-display-lg text-secondary mb-12">
          How will you be contributing?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CONTRIBUTIONS.map(card => (
            <div key={card.title} className="bg-[#EAECF5] rounded-[1.5rem] p-8">
              {/* Blue circle icon */}
              <div className="w-16 h-16 bg-[#2233CC] rounded-full flex items-center justify-center mb-6">
                <span
                  className="material-symbols-outlined text-white text-3xl"
                  style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}
                >
                  {card.icon}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-headline-md text-headline-md text-on-surface font-bold mb-4">
                {card.title}
              </h3>

              {/* Bullet points */}
              <ul className="space-y-3">
                {card.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2 text-[#2233CC] font-body-md text-body-md">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-[#2233CC] shrink-0" />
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