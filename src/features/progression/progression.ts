import type { GameSave, PlayerRank } from '../../types/game'

export function getRankForLevel(level: number): PlayerRank {
  if (level >= 75) return 'SSS'
  if (level >= 50) return 'SS'
  if (level >= 40) return 'S'
  if (level >= 30) return 'A'
  if (level >= 20) return 'B'
  if (level >= 10) return 'C'
  if (level >= 5) return 'D'
  return 'E'
}

export function getRequiredExp(level: number): number {
  return level * 100
}

export function grantExp(save: GameSave, amount: number): GameSave {
  if (!Number.isInteger(amount) || amount <= 0) {
    throw new Error('EXP harus berupa bilangan bulat positif.')
  }

  let level = save.player.level
  let exp = save.player.exp + amount

  while (exp >= getRequiredExp(level)) {
    exp -= getRequiredExp(level)
    level += 1
  }

  return {
    ...save,
    player: {
      ...save.player,
      level,
      exp,
      rank: getRankForLevel(level),
    },
  }
}
