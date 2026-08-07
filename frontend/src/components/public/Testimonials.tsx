import { useEffect, useState } from 'react'
import { testimonialService } from '@/services/testimonialService'

interface Testimonial {
  _id: string
  name: string
  batch: string
  quote: string
  avatar?: string
}

const CARDS_PER_SLIDE = 3
const SLIDE_INTERVAL_MS = 3000

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const data = await testimonialService.getAll()
        setTestimonials(data)
      } catch (error) {
        console.error('Error fetching testimonials:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchTestimonials()
  }, [])

  const slideCount = Math.ceil(testimonials.length / CARDS_PER_SLIDE)

  useEffect(() => {
    if (slideCount <= 1) return
    const timer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % slideCount)
    }, SLIDE_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [slideCount])

  const slides = Array.from({ length: slideCount }, (_, i) =>
    testimonials.slice(i * CARDS_PER_SLIDE, i * CARDS_PER_SLIDE + CARDS_PER_SLIDE)
  )

  if (loading) {
    return (
      <section className="py-24 bg-white">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
          <span className="animate-spin inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      </section>
    )
  }

  if (testimonials.length === 0) {
    return null
  }

  return (
    <section className="py-24 bg-white">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
        <h2 className="font-headline-lg text-headline-lg mb-16">Hear it from our former Student Partners</h2>

        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {slides.map((slide, slideIndex) => (
              <div
                key={slideIndex}
                className="w-full flex-shrink-0 grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {slide.map(t => (
                  <div
                    key={t._id}
                    className="bg-soft-gray p-8 rounded-2xl text-left border border-border-subtle relative"
                  >
                    <span className="material-symbols-outlined text-primary text-5xl absolute top-6 right-6 opacity-20">
                      format_quote
                    </span>
                    <p className="text-body-lg mb-8 leading-relaxed">{t.quote}</p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/20 rounded-full overflow-hidden">
                        {t.avatar && (
                          <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                        )}
                      </div>
                      <div>
                        <p className="font-label-md">{t.name}</p>
                        <p className="text-label-sm text-on-surface-variant">{t.batch}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Pagination dots */}
        {slideCount > 1 && (
          <div className="flex justify-center gap-2 mt-12">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === activeSlide ? 'bg-primary' : 'bg-border-subtle'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}