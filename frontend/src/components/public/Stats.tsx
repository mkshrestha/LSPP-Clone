import { useInView } from '@/hooks/useInView'
import { useCountUp } from '@/hooks/useCountUp'

const STATS = [
  { target: 95, label: 'Student Partners enrolled', suffix: '' },
  { target: 80, label: 'Knowledge sharing sessions delivered', suffix: '+' },
  { target: 5, label: 'Student Partners hired', suffix: '' },
  { target: 2100, label: 'Students impacted by LSPs', suffix: '+' },
]

function StatItem({ target, label, suffix }: { target: number; label: string; suffix: string }) {
  const [ref, inView] = useInView()
  const count = useCountUp(target, 2000, inView)

  return (
    <div ref={ref}>
      <p className="text-4xl md:text-6xl font-bold mb-2 tabular-nums">{count}{suffix}</p>
      <p className="font-label-md uppercase tracking-widest opacity-80">{label}</p>
    </div>
  )
}

export default function Stats() {
  return (
    <section className="py-20 bg-primary text-on-primary" id="stats">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {STATS.map(stat => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  )
}