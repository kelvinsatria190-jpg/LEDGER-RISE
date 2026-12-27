import type { StoryScene } from '../../../features/story/types'

export const chapter01Scenes: StoryScene[] = [
  {
    id: 'chapter01-adrian-question',
    chapter: 1,
    title: 'A Question from Adrian',
    choices: [
      {
        id: 'choice-a',
        text: 'Karena akuntansi hanya berfungsi untuk menghitung keuntungan.',
        nextSceneId: null,
      },
      {
        id: 'choice-b',
        text: 'Karena transaksi dicatat dengan benar dan dapat dibuktikan.',
        nextSceneId: null,
      },
      {
        id: 'choice-c',
        text: 'Karena laporan keuangan tidak membutuhkan bukti transaksi.',
        nextSceneId: null,
      },
    ],
  },
]
