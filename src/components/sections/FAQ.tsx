import { useState } from 'react'

const FAQ_ITEMS = [
  {
    question: 'Why Student Partnership Program?',
    answer:
      'Over the years, we have onboarded thousands of students into our fellowship programs and hired them as designers, engineers, managers, and more. And through all these years, we have seen the challenges that students, as well as colleges in Nepal, face to prepare graduates for real professional work. The Student Partnership Program invests in you to close the gap between academics and industry by offering real work-life experiences to students. We believe your ideas have the power to lead the way and help us build future leaders and join the profession confidently.',
  },
  {
    question: 'What are the key dates for application?',
    answer: 'The application for 2026 is now open! The deadline is on February 27, 2026.',
  },
  {
    question: 'Who can participate?',
    answer:
      'One must be an undergraduate student from Nepal who wants to grow their career in technology or is enrolled in a similar degree.',
  },
  {
    question: 'What are the traits we value?',
    list: [
      'Embracing openness',
      'Active engagement',
      'Solution oriented',
      'Team work',
      'Pursuit of excellence',
    ],
  },
  {
    question: 'What is the cost of participation?',
    answer: 'There is no cost in joining this program.',
  },
  {
    question: 'Is there any compensation?',
    answer:
      'As a part of the Leapfrog Student Partnership Program, you will get professional exposure as well as various tech and non-tech training opportunities to enhance your skill.',
  },
  {
    question: 'How much time do I have to commit?',
    answer:
      'The program requires a commitment of two sessions per month, each approximately 2-3 hours long. This includes one on-site monthly meetup and one virtual session. Applicants must attend all sessions, be present on-site for the monthly meetups, and organize KSS in their colleges or communities.',
  },
  {
    question: 'What happens at the end of the program?',
    answer:
      'The program concludes with a Graduation Day celebration, where participants receive a certificate of completion, an experience letter, and some cool SWAGs to acknowledge their journey and achievements.',
  },
  {
    question: 'How does the selection process work?',
    selectionProcess: {
      intro: 'Our selection process takes place in two phases.',
      phases: [
        {
          title: 'First Phase:',
          steps: ['Submit an application form', 'Application review'],
        },
        {
          title: 'Second Phase:',
          steps: ['A brief remote interview', 'Twenty selected applicants will be a part of the program'],
        },
      ],
    },
  },
  {
    question: 'I have a question, what should I do?',
    answerWithEmail: {
      before: 'Drop an email at ',
      email: 'studentpartner@lftechnology.com',
      after: '.',
    },
  },
  {
    question: 'What qualities do you look for in a successful applicant?',
    answer:
      'We look for students who are passionate about technology, show leadership potential, and have a commitment to learning and collaboration.',
  },
  {
    question: 'What is the total duration of the Leapfrog Student Partnership Program (LSPP)?',
    answer: 'The program will run for six months: April to September.',
  },
  {
    question: 'Is the program open to students from outside the Kathmandu Valley?',
    answer:
      'Yes, the program is open to students from all provinces. However, out-of-valley participants may need to travel for certain events/sessions.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-24 bg-white" id="faq">
      <div className="max-w-3xl mx-auto px-margin-mobile">
        <h2 className="text-3xl font-extrabold mb-12 text-center" style={{ color: '#f5a623' }}>
          Frequently Asked Questions
        </h2>

        <div className="border border-border-subtle rounded-lg overflow-hidden divide-y divide-border-subtle">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div key={i}>
                <button
                  className="w-full flex justify-between items-center gap-4 px-6 py-4 text-left transition-colors"
                  style={{ backgroundColor: '#e4eafa' }}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-sm" style={{ color: '#1e2a78' }}>
                    {item.question}
                  </span>
                  <span
                    className={`material-symbols-outlined shrink-0 transition-transform ${isOpen ? '' : 'rotate-180'}`}
                    style={{ color: '#1e2a78' }}
                  >
                    expand_less
                  </span>
                </button>

                <div
                  className="overflow-hidden transition-all duration-300 ease-out bg-white"
                  style={{ maxHeight: isOpen ? '1000px' : '0' }}
                >
                  <div className="px-6 py-4 text-sm text-on-surface-variant">
                    {item.answer && <p>{item.answer}</p>}

                    {item.list && (
                      <ol className="list-[lower-alpha] list-inside space-y-1">
                        {item.list.map((point, idx) => (
                          <li key={idx}>{point}</li>
                        ))}
                      </ol>
                    )}

                    {item.selectionProcess && (
                      <div className="space-y-3">
                        <p>{item.selectionProcess.intro}</p>
                        {item.selectionProcess.phases.map((phase, idx) => (
                          <div key={idx}>
                            <p className="font-bold">{phase.title}</p>
                            <ol className="list-decimal list-inside space-y-0.5">
                              {phase.steps.map((step, sIdx) => (
                                <li key={sIdx}>{step}</li>
                              ))}
                            </ol>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.answerWithEmail && (
                      <p>
                        {item.answerWithEmail.before}
                        <a
                          href={`mailto:${item.answerWithEmail.email}`}
                          className="text-primary hover:underline"
                        >
                          {item.answerWithEmail.email}
                        </a>
                        {item.answerWithEmail.after}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}