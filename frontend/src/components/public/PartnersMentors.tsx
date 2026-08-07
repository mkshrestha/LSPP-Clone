import { useEffect, useState } from 'react'
import { mentorService } from '@/services/mentorService'
import { studentService } from '@/services/studentService'

interface Person {
  name: string
  role: string
  bio: string
  linkedin?: string
  photo: string
}

function PersonCard({ person }: { person: Person }) {
  return (
    <div className="group relative h-80 [perspective:1000px]">
      <div className="relative w-full h-full transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">

        {/* Front */}
        <div className="absolute inset-0 [backface-visibility:hidden] bg-[#E8F5E9] rounded-2xl p-5 flex flex-col items-center">
          <div className="w-full h-48 rounded-xl overflow-hidden mb-4 bg-white">
            <img
              src={person.photo}
              alt={person.name}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <p className="font-bold text-on-surface text-center text-sm leading-tight">{person.name}</p>
          <p className="text-primary text-xs text-center mt-1">{person.role}</p>
        </div>

        {/* Back */}
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-primary rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <p className="font-bold text-white text-base mb-1">{person.name}</p>
            <p className="text-white/80 text-xs font-semibold mb-4">{person.role}</p>
            <p className="text-white/90 text-xs leading-relaxed line-clamp-6">{person.bio}</p>
          </div>
          {person.linkedin && (
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
              <div className="w-8 h-8 bg-white/20 rounded flex items-center justify-center mt-4 hover:bg-white/30 transition-colors">
                <span className="text-white text-xs font-bold">in</span>
              </div>
            </a>
          )}
        </div>

      </div>
    </div>
  )
}

function PersonGrid({ people, title, subtitle }: { people: Person[]; title: string; subtitle: string }) {
  return (
    <div className="mb-20">
      <div className="text-center mb-10">
        <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg font-extrabold text-primary mb-3">
          {title}
        </h2>
        <p className="text-on-surface-variant font-body-md">{subtitle}</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {people.map(person => (
          <PersonCard key={person.name} person={person} />
        ))}
      </div>
    </div>
  )
}

export default function PartnersMentors() {
  const [mentors, setMentors] = useState<Person[]>([])
  const [students, setStudents] = useState<Person[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [mentorData, studentData] = await Promise.all([
          mentorService.getAll(),
          studentService.getAll(),
        ])
        setMentors(mentorData)
        setStudents(studentData)
      } catch (error) {
        console.error('Error fetching mentors/students:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) {
    return (
      <section className="py-24 bg-white" id="people">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
          <span className="animate-spin inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      </section>
    )
  }

  return (
    <section className="py-24 bg-white" id="people">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        {mentors.length > 0 && (
          <PersonGrid
            people={mentors}
            title="Meet our mentors"
            subtitle="The industry experts shaping the student partners to learn, lead and grow."
          />
        )}
        {students.length > 0 && (
          <PersonGrid
            people={students}
            title="Meet our student partners"
            subtitle="The driven students representing LSPP across campuses."
          />
        )}
      </div>
    </section>
  )
}