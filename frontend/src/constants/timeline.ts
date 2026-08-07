export interface TimelineStep {
  id: number
  phase: string
  title: string
  description: string
  date?: string
}

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    id: 1,
    phase: 'Phase 1',
    title: 'Applications Open',
    description: 'Fill out the online application form. Share your background, interests, and why you want to be a Student Partner.',
    date: 'January – February 27',
  },
  {
    id: 2,
    phase: 'Phase 2',
    title: 'Application Review',
    description: 'The LSPP team reviews all submissions and shortlists the most promising candidates.',
    date: 'Early March',
  },
  {
    id: 3,
    phase: 'Phase 3',
    title: 'Remote Interviews',
    description: 'Shortlisted applicants are invited for a remote interview to assess fit, motivation, and communication skills.',
    date: 'Mid March',
  },
  {
    id: 4,
    phase: 'Phase 4',
    title: '20 Partners Selected',
    description: 'Twenty students from across Nepal are selected to join as Leapfrog Student Partners.',
    date: 'Late March',
  },
  {
    id: 5,
    phase: 'Phase 5',
    title: 'Program Runs',
    description: 'Six months of mentorship, training, and community engagement — two sessions per month (one on-site, one virtual).',
    date: 'April – September',
  },
  {
    id: 6,
    phase: 'Phase 6',
    title: 'Graduation Day',
    description: 'Complete the program and graduate with a certificate, experience letter, and the LSPP network behind you.',
    date: 'October',
  },
]
