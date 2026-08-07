import { useEffect, useState } from 'react'
import { highlightService } from '@/services/highlightService'

interface Highlight {
  src: string
  span: string
  height: string
}

export default function Highlights() {
  const [tiles, setTiles] = useState<Highlight[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchHighlights = async () => {
      try {
        const data = await highlightService.getAll()
        setTiles(data)
      } catch (error) {
        console.error('Error fetching highlights:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchHighlights()
  }, [])

  if (loading) {
    return (
      <section className="py-24 bg-background">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
          <span className="animate-spin inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      </section>
    )
  }

  if (tiles.length === 0) {
    return null
  }

  return (
    <section className="py-24 bg-background">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <h2 className="font-headline-lg text-headline-lg mb-12 text-center">
          Some nostalgic memo<span className="text-primary italic">REELs...</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {tiles.map((tile, i) => (
            <div key={i} className={`${tile.span || 'col-span-1'} ${tile.height || 'h-64'}`}>
              <img
                src={tile.src}
                alt={`Highlight ${i + 1}`}
                className="w-full h-full object-cover rounded-2xl hover:scale-[1.02] transition-standard"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}