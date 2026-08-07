import { useEffect, useState } from 'react'
import { resourceService } from '@/services/resourceService'

interface Resource {
  title: string
  cta: string
  bg: string
  image: string
  link: string
}

export default function Resources() {
  const [resources, setResources] = useState<Resource[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const data = await resourceService.getAll()
        setResources(data)
      } catch (error) {
        console.error('Error fetching resources:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchResources()
  }, [])

  if (loading) {
    return (
      <section className="py-24 bg-white" id="resources">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
          <span className="animate-spin inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      </section>
    )
  }

  if (resources.length === 0) {
    return null
  }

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
          {resources.map(r => (
            <a
              key={r.title}
              href={r.link || '#'}
              target={r.link && r.link !== '#' ? '_blank' : undefined}
              rel="noopener noreferrer"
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