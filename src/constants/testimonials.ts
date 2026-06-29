export interface Testimonial {
  id: number
  name: string
  batch: string
  quote: string
  avatar?: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Aakash Rana',
    batch: 'Batch of 2025',
    quote:
      'LSPP was a turning point that transformed not just my skills, but me as a person. It bridged every gap I had, from communication to confidence, from being a learner to becoming a mentor. What I love most about this program is the people and environment — a community that constantly pushes you to grow, where everyone celebrates your wins and supports you through challenges. LSPP didn\u2019t just make me a better engineer, it made me a confident leader ready to take on the world.',
    avatar: '/images/testimonials/aakash-rana.png',
  },
  {
    id: 2,
    name: 'Suparna Neupane',
    batch: 'Batch of 2025',
    quote:
      'It\u2019s amazing how much you can grow professionally and technically in just six months. LSPP is a fantastic opportunity to explore your tech career, build networks, and gain industry relevant skills. The highlight is the constant optimism and support from facilitators and mentors.',
    avatar: '/images/testimonials/suparna-neupane.png',
  },
  {
    id: 3,
    name: 'Aashra Pradhan',
    batch: 'Batch of 2024',
    quote:
      'LSPP gave me the chance to learn from industry seasoned professionals, build confidence, and develop my skills in leadership and professionalism. I felt the growth firsthand—it was practical and meaningful. One of the highlights was being able to share what I learnt, by leading sessions for thousands of peers, which felt incredible. It wasn\u2019t just about personal growth but also contributing to Nepal\u2019s tech ecosystem.',
    avatar: '/images/testimonials/aashra-pradhan.png',
  },
  {
    id: 4,
    name: 'Priti Ranabhat',
    batch: 'Batch of 2024',
    quote:
      'The program has been a transformative experience that pushed me out of my comfort zone and helped me grow as a leader. As someone attending from outside the Kathmandu Valley, I found the program incredibly inclusive and empowering. It gave me the confidence to take bold steps, the courage to embrace responsibilities, and the determination to make a real impact.',
    avatar: '/images/testimonials/priti-ranabhat.png',
  },
  {
    id: 5,
    name: 'Purna Shrestha',
    batch: 'Batch of 2023',
    quote:
      'From day one, I felt like I\u2019d found my tribe—a community buzzing with growth, laughter, growth, and the occasional tech-related pun. LSPP sharpened my skills, boosted my confidence, and ultimately paved the way for me to become an Associate Software Engineer at Leapfrog. Working alongside such talented people, so early in my career, is both humbling and inspiring—reminding me that growth is a continuous process.',
    avatar: '/images/testimonials/purna-shrestha.png',
  },
  {
    id: 6,
    name: 'Gaurav Pratap Shrestha',
    batch: 'Batch of 2022',
    quote:
      'I am grateful to the LSP Program for offering the fantastic platform and mentorships that enhanced both my soft and technical skills which has led to the exponential growth of my tech career.',
    avatar: '/images/testimonials/gaurav-pratap-shrestha.png',
  },
]