const RESOURCES = [
  {
    title: 'Event & Insights videos',
    cta: 'Watch on YouTube',
    bg: '#dde3fa',
    image: '/images/resources/event-insights.png',
  },
  {
    title: 'Workshops',
    cta: 'Checkout recordings',
    bg: '#dcf3e3',
    image: '/images/resources/workshops.png',
  },
  {
    title: 'Projects by Partners',
    cta: 'Checkout latest projects',
    bg: '#faefd6',
    image: '/images/resources/projects.png',
  },
  {
    title: 'Look at the Byte Side',
    cta: 'Checkout on Linkedin',
    bg: '#fbe2e4',
    image: '/images/resources/byte-side.png',
  },
]

export default function Resources() {
  return (
    <section className="py-24 bg-white" id="resources">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <h2 className="text-4xl font-extrabold mb-4 text-center" style={{ color: '#2952e3' }}>
          Resources
        </h2>
        <p className="text-center text-on-surface-variant mb-12">
          Take a 'byte' into what we cook - explore some great resources to get started.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {RESOURCES.map(r => (
            <a
              key={r.title}
              href="#"
              className="group rounded-2xl overflow-hidden transition-standard hover-lift"
              style={{ backgroundColor: r.bg }}
            >
            
              <div className="w-full aspect-square flex items-center justify-center p-6">
                <img src={r.image} alt={r.title} className="w-full h-full object-contain" />
          
              </div>

              <div className="px-6 pb-6">
                <h4 className="font-bold text-base mb-1">{r.title}</h4>
                <span className="text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  {r.cta}
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}