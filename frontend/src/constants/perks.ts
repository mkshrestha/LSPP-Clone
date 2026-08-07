export interface Perk {
  id: number
  icon: string
  title: string
  bullets: string[]
}

export const PERKS: Perk[] = [
  {
    id: 1,
    icon: 'front_hand',
    title: 'Become a leader and empower your peers',
    bullets: [
      'Mentorship from industry experts',
      'Empower your peers by facilitating knowledge sharing sessions',
    ],
  },
  {
    id: 2,
    icon: 'footprint',
    title: 'Take a step into the professional world',
    bullets: [
      'Professional growth and exposure',
      'Opportunity to network with Leapfroggers',
    ],
  },
  {
    id: 3,
    icon: 'workspace_premium',
    title: 'Be eligible for exquisite rewards',
    bullets: [
      'Access to curated trainings, courses and resources',
      'Customized goodies, recommendation letters and certificates',
    ],
  },
  {
    id: 4,
    icon: 'psychiatry',
    title: 'All-round learning and personal growth',
    bullets: [
      'Guidance and support for your projects',
      'Development of essential soft skills',
    ],
  },
]