export type EducationStatus = 'completed' | 'ongoing'

export type EducationRecord = {
  id: string
  examination: string
  level: string
  institution: string
  passingYear: string
  board: string
  result: string
  status: EducationStatus
  statusLabel: string
  academicStage: string
  description: string
  image: string
  imageAlt: string
}

export const educationRecords: EducationRecord[] = [
  {
    id: 'ssc',
    examination: 'SSC',
    level: 'Secondary School Certificate',
    institution: 'Charmohonpur High School',
    passingYear: '2026',
    board: 'Rajshahi Education Board',
    result: 'GPA 5',
    status: 'completed',
    statusLabel: 'Completed',
    academicStage: 'SSC 2026',
    description:
      'A completed chapter from Charmohonpur High School under the Rajshahi Education Board — the first milestone in this archive.',
    image: '/images/Charmohonpur High School.jpg',
    imageAlt: 'Charmohonpur High School',
  },
  {
    id: 'hsc',
    examination: 'HSC',
    level: 'Higher Secondary Certificate',
    institution: 'Rajshahi Cantonment Public School',
    passingYear: 'To be added',
    board: 'To be added',
    result: 'To be added',
    status: 'ongoing',
    statusLabel: 'Currently Studying',
    academicStage: 'HSC',
    description:
      'An HSC first-year science student at Rajshahi Cantonment Public School. The next chapter is still being written.',
    image: '/images/college-crest.jpg',
    imageAlt: 'Crest of Rajshahi Cantonment Public School & College',
  },
]
