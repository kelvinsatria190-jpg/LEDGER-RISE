import type { QuestDefinition } from '../../../features/quests/types'

export const chapter01Quests: QuestDefinition[] = [
  {
    id: 'chapter01-missing-receipt',
    chapter: 1,
    type: 'investigation',
    title: 'The Missing Receipt',
    description:
      'Adrian menemukan transaksi yang belum memiliki bukti pendukung. Telusuri dokumen dan cari tahu apa yang sebenarnya terjadi.',
    rewardExp: 75,
  },
]
