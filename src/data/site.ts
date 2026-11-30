export type Frame = {
  id: number
  src: string
  title: string
  meta: string
  ratio: string
  alt: string
}

export const profile = {
  name: 'Leo Omar',
  first: 'Leo',
  last: 'Omar',
  school: 'Rajshahi Cantonment Public School & College',
  section: 'Science',
  status: 'HSC First Year',
  location: 'Rajshahi, Bangladesh',
  facebook: 'https://www.facebook.com/leo.omar.489581',
}

export const developer = {
  name: 'Hasib Hasan',
  whatsapp: 'https://wa.me/8801872016268',
  whatsappNumber: '01872016268',
}

export const navItems = [
  { id: 'home', label: 'Home', index: '01', path: '/' },
  { id: 'about', label: 'About', index: '02', path: '/about' },
  { id: 'education', label: 'Education', index: '03', path: '/education' },
  { id: 'memories', label: 'Memories', index: '04', path: '/memories' },
  { id: 'contact', label: 'Contact', index: '05', path: '/contact' },
] as const

export const heroFacts = [
  { label: 'Currently', value: 'HSC First Year' },
  { label: 'Field', value: 'Science' },
  { label: 'Based in', value: 'Rajshahi' },
]

export const interests = ['Science', 'Football', 'Friends', 'Photographs']

export const frames: Frame[] = [
  {
    id: 1,
    src: '/images/new-journey.png',
    title: 'The start of a new journey',
    meta: 'College, day one',
    ratio: 'aspect-[4/3]',
    alt: 'Group of students in uniform posing in front of a green college banner',
  },
  {
    id: 2,
    src: '/images/frame-6.jpg',
    title: 'Portrait, No. 06',
    meta: 'Outdoors',
    ratio: 'aspect-[3/4]',
    alt: 'Portrait of Leo Omar leaning on a wooden railing outdoors',
  },
  {
    id: 3,
    src: '/images/turf-night.jpg',
    title: 'Turf nights',
    meta: 'With the team',
    ratio: 'aspect-[4/3]',
    alt: 'Group photo on a floodlit football turf at night',
  },
  {
    id: 4,
    src: '/images/gift-from-mam.jpg',
    title: 'A gift from Mam',
    meta: 'In the classroom',
    ratio: 'aspect-[4/3]',
    alt: 'Leo Omar receiving a book from a teacher in the classroom',
  },
  {
    id: 5,
    src: '/images/frame-7.jpg',
    title: 'Portrait, No. 07',
    meta: 'A quiet afternoon',
    ratio: 'aspect-[3/4]',
    alt: 'Portrait of Leo Omar seated against a green garden backdrop',
  },
  {
    id: 6,
    src: '/images/kacchi-afternoon.jpg',
    title: 'Kacchi afternoon',
    meta: 'Around the table',
    ratio: 'aspect-[4/3]',
    alt: 'Leo Omar seated at a restaurant table with a golden geometric screen',
  },
  {
    id: 7,
    src: '/images/lunch-with-friends.jpg',
    title: 'Lunch with friends',
    meta: 'The good kind of hour',
    ratio: 'aspect-[4/3]',
    alt: 'Friends sharing a meal of biryani around a restaurant table',
  },
  {
    id: 8,
    src: '/images/event-day.jpg',
    title: 'Event day',
    meta: 'With the class',
    ratio: 'aspect-[4/3]',
    alt: 'Students in uniform holding books together in a classroom',
  },
  {
    id: 9,
    src: '/images/frame-10.jpg',
    title: 'Portrait, No. 10',
    meta: 'Light and shade',
    ratio: 'aspect-[3/4]',
    alt: 'Portrait of Leo Omar in dark shirt with sunglasses and a clear sky',
  },
  {
    id: 10,
    src: '/images/turf-team.jpg',
    title: 'On the turf',
    meta: 'After the game',
    ratio: 'aspect-[4/3]',
    alt: 'Football team gathered on a green turf ground after a match',
  },
  {
    id: 11,
    src: '/images/frame-11.jpg',
    title: 'Portrait, No. 11',
    meta: 'In the frame',
    ratio: 'aspect-[3/4]',
    alt: 'Portrait of Leo Omar with a softly blurred green background',
  },
  {
    id: 12,
    src: '/images/turf-wide.jpg',
    title: 'Full circle',
    meta: 'The long view',
    ratio: 'aspect-[4/3]',
    alt: 'Wide view of the football turf with players gathered together',
  },
]
