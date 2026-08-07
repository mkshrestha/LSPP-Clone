import Mentor from '../models/Mentor.js';
import Student from '../models/Student.js';
import Resource from '../models/Resource.js';
import Highlight from '../models/Highlight.js';
import Testimonial from '../models/Testimonial.js';

const MENTORS = [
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
];

const STUDENT_PARTNERS = [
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
];

const RESOURCES = [
  {
    title: 'Event & Insights videos',
    cta: 'Watch on YouTube',
    bg: '#dde3fa',
    image: '/images/resources/event-insights.png',
    link: '#',
  },
  {
    title: 'Workshops',
    cta: 'Checkout recordings',
    bg: '#dcf3e3',
    image: '/images/resources/workshops.png',
    link: '#',
  },
  {
    title: 'Projects by Partners',
    cta: 'Checkout latest projects',
    bg: '#faefd6',
    image: '/images/resources/projects.png',
    link: '#',
  },
  {
    title: 'Look at the Byte Side',
    cta: 'Checkout on Linkedin',
    bg: '#fbe2e4',
    image: '/images/resources/byte-side.png',
    link: '#',
  },
];

const HIGHLIGHTS = [
  { src: '/images/highlights/1.jpg', span: 'col-span-2 row-span-2', height: 'min-h-[34rem]' },
  { src: '/images/highlights/2.jpg', span: 'col-span-1', height: 'h-64' },
  { src: '/images/highlights/3.jpg', span: 'col-span-1', height: 'h-64' },
  { src: '/images/highlights/4.JPG', span: 'col-span-1', height: 'h-64' },
  { src: '/images/highlights/7.jpg', span: 'col-span-1', height: 'h-64' },
  { src: '/images/highlights/6.JPG', span: 'col-span-2', height: 'h-96' },
  { src: '/images/highlights/5.JPG', span: 'col-span-2 row-span-2', height: 'min-h-[34rem]' },
  { src: '/images/highlights/8.JPG', span: 'col-span-2', height: 'h-96' },
];

const TESTIMONIALS = [
  {
    name: 'Aakash Rana',
    batch: 'Batch of 2025',
    quote:
      'LSPP was a turning point that transformed not just my skills, but me as a person. It bridged every gap I had, from communication to confidence, from being a learner to becoming a mentor. What I love most about this program is the people and environment — a community that constantly pushes you to grow, where everyone celebrates your wins and supports you through challenges. LSPP didn’t just make me a better engineer, it made me a confident leader ready to take on the world.',
    avatar: '/images/testimonials/aakash-rana.png',
  },
  {
    name: 'Suparna Neupane',
    batch: 'Batch of 2025',
    quote:
      'It’s amazing how much you can grow professionally and technically in just six months. LSPP is a fantastic opportunity to explore your tech career, build networks, and gain industry relevant skills. The highlight is the constant optimism and support from facilitators and mentors.',
    avatar: '/images/testimonials/suparna-neupane.png',
  },
  {
    name: 'Aashra Pradhan',
    batch: 'Batch of 2024',
    quote:
      'LSPP gave me the chance to learn from industry seasoned professionals, build confidence, and develop my skills in leadership and professionalism. I felt the growth firsthand—it was practical and meaningful. One of the highlights was being able to share what I learnt, by leading sessions for thousands of peers, which felt incredible. It wasn’t just about personal growth but also contributing to Nepal’s tech ecosystem.',
    avatar: '/images/testimonials/aashra-pradhan.png',
  },
  {
    name: 'Priti Ranabhat',
    batch: 'Batch of 2024',
    quote:
      'The program has been a transformative experience that pushed me out of my comfort zone and helped me grow as a leader. As someone attending from outside the Kathmandu Valley, I found the program incredibly inclusive and empowering. It gave me the confidence to take bold steps, the courage to embrace responsibilities, and the determination to make a real impact.',
    avatar: '/images/testimonials/priti-ranabhat.png',
  },
  {
    name: 'Purna Shrestha',
    batch: 'Batch of 2023',
    quote:
      'From day one, I felt like I’d found my tribe—a community buzzing with growth, laughter, growth, and the occasional tech-related pun. LSPP sharpened my skills, boosted my confidence, and ultimately paved the way for me to become an Associate Software Engineer at Leapfrog. Working alongside such talented people, so early in my career, is both humbling and inspiring—reminding me that growth is a continuous process.',
    avatar: '/images/testimonials/purna-shrestha.png',
  },
  {
    name: 'Gaurav Pratap Shrestha',
    batch: 'Batch of 2022',
    quote:
      'I am grateful to the LSP Program for offering the fantastic platform and mentorships that enhanced both my soft and technical skills which has led to the exponential growth of my tech career.',
    avatar: '/images/testimonials/gaurav-pratap-shrestha.png',
  },
];

export const seedData = async () => {
  try {
    const mentorCount = await Mentor.countDocuments();
    if (mentorCount === 0) {
      console.log('Seeding mentors...');
      await Mentor.insertMany(MENTORS);
    }

    const studentCount = await Student.countDocuments();
    if (studentCount === 0) {
      console.log('Seeding student partners...');
      await Student.insertMany(STUDENT_PARTNERS);
    }

    const resourceCount = await Resource.countDocuments();
    if (resourceCount === 0) {
      console.log('Seeding resources...');
      await Resource.insertMany(RESOURCES);
    }

    const highlightCount = await Highlight.countDocuments();
    if (highlightCount === 0) {
      console.log('Seeding highlights...');
      await Highlight.insertMany(HIGHLIGHTS);
    }

    const testimonialCount = await Testimonial.countDocuments();
    if (testimonialCount === 0) {
      console.log('Seeding testimonials...');
      await Testimonial.insertMany(TESTIMONIALS);
    }

    console.log('Database seeding checks completed.');
  } catch (error) {
    console.error('Error seeding data:', error.message);
  }
};
