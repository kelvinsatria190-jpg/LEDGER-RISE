import type { DialogueConversation } from '../../../features/dialogue/types'

export const chapter01Dialogues: DialogueConversation[] = [
  {
    id: 'chapter01-adrian-intro',
    chapter: 1,
    lines: [
      {
        id: 'adrian-01',
        speaker: 'Adrian',
        text: 'Selamat datang di Aurelius Group. Sebelum kita mulai, aku ingin mengetahui cara berpikirmu tentang akuntansi.',
      },
      {
        id: 'adrian-02',
        speaker: 'Adrian',
        text: 'Menurutmu, mengapa setiap transaksi perusahaan harus dicatat dengan benar?',
      },
      {
        id: 'player-01',
        speaker: 'Kamu',
        text: 'Aku siap menjelaskan pemahamanku.',
      },
      {
        id: 'adrian-03',
        speaker: 'Adrian',
        text: 'Bagus. Pilih jawaban yang paling tepat. Ingat, keputusan kecil bisa memengaruhi kepercayaan perusahaan.',
      },
    ],
  },
]
