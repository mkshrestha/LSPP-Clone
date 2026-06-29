import { useEffect, useState } from 'react'
import { TESTIMONIALS } from '@/constants/testimonials'

const CARDS_PER_SLIDE = 3
const SLIDE_INTERVAL_MS = 3000

export default function Testimonials() {
  const slideCount = Math.ceil(TESTIMONIALS.length / CARDS_PER_SLIDE)
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % slideCount)
    }, SLIDE_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [slideCount])

  const slides = Array.from({ length: slideCount }, (_, i) =>
    TESTIMONIALS.slice(i * CARDS_PER_SLIDE, i * CARDS_PER_SLIDE + CARDS_PER_SLIDE)
  )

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
                    key={t.id}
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
      </div>
    </section>
  )
}