export interface Mission {
  id: string
  title: string
  chapter: number
  description: string
  question: string
  options: string[]
  correctAnswer: string
  rewardExp: number
}

export const chapter01Missions: Mission[] = [
  {
    id: 'chapter01-mission01',
    title: 'The Accounting Equation',
    chapter: 1,
    description:
      'Aurelius Group sedang memulai bisnis baru. Adrian memintamu menganalisis posisi keuangan perusahaan.',
    question:
      'Perusahaan memiliki total aset Rp14.000.000 dan liabilitas Rp4.000.000. Berapa total ekuitasnya?',
    options: [
      'Rp4.000.000',
      'Rp10.000.000',
      'Rp14.000.000',
      'Rp18.000.000',
    ],
    correctAnswer: 'Rp10.000.000',
    rewardExp: 100,
  },
]
