import type { GameSave } from '../../types/game'
import { grantExp } from './progression'

export interface MissionCompletionResult {
  save: GameSave
  newlyCompleted: boolean
}

export function completeMission(
  save: GameSave,
  missionId: string,
  rewardExp: number,
): MissionCompletionResult {
  const id = missionId.trim()

  if (!id) {
    throw new Error('ID misi tidak boleh kosong.')
  }

  if (save.progress.completedMissions.includes(id)) {
    return {
      save,
      newlyCompleted: false,
    }
  }

  const rewardedSave = grantExp(save, rewardExp)

  return {
    save: {
      ...rewardedSave,
      progress: {
        ...rewardedSave.progress,
        completedMissions: [
          ...rewardedSave.progress.completedMissions,
          id,
        ],
      },
    },
    newlyCompleted: true,
  }
}
