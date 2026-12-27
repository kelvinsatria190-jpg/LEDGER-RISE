import type { GameSave, QuestStatus } from '../../types/game'
import { grantExp } from '../progression/progression'
import type { QuestDefinition } from './types'

function validateQuest(quest: QuestDefinition): void {
  if (!quest.id.trim()) {
    throw new Error('ID quest tidak boleh kosong.')
  }

  if (!quest.title.trim()) {
    throw new Error('Judul quest tidak boleh kosong.')
  }

  if (!Number.isInteger(quest.chapter) || quest.chapter < 1) {
    throw new Error('Chapter quest tidak valid.')
  }

  if (!Number.isInteger(quest.rewardExp) || quest.rewardExp < 0) {
    throw new Error('Reward EXP harus berupa bilangan bulat nonnegatif.')
  }
}

function requireQuestStatus(
  save: GameSave,
  questId: string,
  expectedStatus: QuestStatus,
): void {
  const currentStatus = save.quests.statuses[questId]

  if (currentStatus !== expectedStatus) {
    throw new Error(
      `Status quest harus ${expectedStatus}. Status saat ini: ${currentStatus ?? 'belum terdaftar'}.`,
    )
  }
}

export function registerQuest(
  save: GameSave,
  quest: QuestDefinition,
): GameSave {
  validateQuest(quest)

  if (quest.chapter !== save.progress.currentChapter) {
    throw new Error('Quest bukan bagian dari chapter aktif.')
  }

  if (save.quests.statuses[quest.id] !== undefined) {
    throw new Error('Quest sudah terdaftar.')
  }

  return {
    ...save,
    quests: {
      ...save.quests,
      statuses: {
        ...save.quests.statuses,
        [quest.id]: 'available',
      },
    },
  }
}

export function activateQuest(
  save: GameSave,
  questId: string,
): GameSave {
  requireQuestStatus(save, questId, 'available')

  return {
    ...save,
    quests: {
      ...save.quests,
      statuses: {
        ...save.quests.statuses,
        [questId]: 'active',
      },
    },
  }
}

export function completeQuest(
  save: GameSave,
  questId: string,
): GameSave {
  requireQuestStatus(save, questId, 'active')

  return {
    ...save,
    quests: {
      ...save.quests,
      statuses: {
        ...save.quests.statuses,
        [questId]: 'completed',
      },
    },
  }
}

export function claimQuestReward(
  save: GameSave,
  quest: QuestDefinition,
): GameSave {
  validateQuest(quest)
  requireQuestStatus(save, quest.id, 'completed')

  const rewardedSave = grantExp(save, quest.rewardExp)

  return {
    ...rewardedSave,
    quests: {
      ...rewardedSave.quests,
      statuses: {
        ...rewardedSave.quests.statuses,
        [quest.id]: 'claimed',
      },
    },
  }
}

export function getQuestStatus(
  save: GameSave,
  questId: string,
): QuestStatus | null {
  return save.quests.statuses[questId] ?? null
}
