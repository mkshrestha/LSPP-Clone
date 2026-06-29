interface Person {
  name: string
  role: string
  bio: string
  linkedin?: string
  photo: string
}

const STUDENT_PARTNERS: Person[] = [
  {
    name: 'Ayam Kattel',
    role: 'Pulchowk Campus',
    bio: 'An engineering student specializing in Electronics, Communication, and Information Engineering with a strong interest in AI, Machine Learning, and Computer Vision. Has hands-on experience in web development, and enjoys exploring new technologies and innovations. Outside of tech, they spend time listening to music and exploring new places.',
    photo: '/images/students/ayam.jpg',
  },
  {
    name: 'Mashiha Krishna Shrestha',
    role: 'Sagarmatha Engineering College',
    bio: "Computer Engineering student with a growing interest in AI and software development. He's currently exploring NLP research and trying to figure out this whole tech world one project at a time. When he's not studying, he's either running half marathons, watching films, or lost in a good book.",
    photo: '/images/students/mashiha.jpg',
  },
  {
    name: 'Nozomi Giri',
    role: 'Kathmandu Engineering College',
    bio: 'Engineering student exploring tech, actively teaching and likes to paint.',
    photo: '/images/students/nozomi.jpg',
  },
  {
    name: 'Viraj Sawad',
    role: 'Kantipur Engineering College',
    bio: 'Computer Engineering student at KEC, deep into AI/ML. Hooked ever since realizing you could get math to mimic something like thought. Spends most of the time learning, building, and doing AI research. Outside of that, coffee and music. Curious by default, comfortable with uncertainty.',
    photo: '/images/students/viraj.jpg',
  },
]

const MENTORS: Person[] = [
  {
    name: 'Bijen Shrestha',
    role: 'Software Engineer',
    bio: 'Returning as a facilitator for LSPP for the second time with 1.5+ years of experience. Enjoys meeting new people, eating good food, boxing and weightlifting.',
    photo: '/images/mentors/bijen.jpg',
  },
  {
    name: 'Purna Shrestha',
    role: 'Associate Software Engineer',
    bio: 'Software Engineer focused on development, building software with a solid foundation in Generative AI. Off the clock, he is into design, music, art, Marvel, and everything related to bikes.',
    photo: '/images/mentors/purna.jpg',
  },
  {
    name: 'Sayomi Prajapati',
    role: 'Associate Manager, Marketing & Communications',
    bio: 'Seasoned marketer with 7+ years of experience in digital marketing, content creation, and events. Interests: Anime, art, Formula 1.',
    photo: '/images/mentors/sayomi.jpg',
  },
  {
    name: 'Suichhya Tamrakar',
    role: 'Officer, Marketing & Communications',
    bio: 'Marketing, content & events creative with 6+ years of experience. Part-time organizational freak, full-time book hoarder with a soft spot for journaling and calligraphy.',
    photo: '/images/mentors/suichhya.jpg',
  },
]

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
  return (
    <section className="py-24 bg-white" id="people">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <PersonGrid
          people={MENTORS}
          title="Meet our mentors"
          subtitle="The industry experts shaping the student partners to learn, lead and grow."
        />
        <PersonGrid
          people={STUDENT_PARTNERS}
          title="Meet our student partners"
          subtitle="The driven students representing LSPP across campuses."
        />
      </div>
    </section>
  )
}