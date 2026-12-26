import type { GameSave, PlayerRank } from '../../types/game'

const SAVE_KEY = 'ledger_game_save_v1'

function isGameSave(value: unknown): value is GameSave {
  if (!value || typeof value !== 'object') return false

  const save = value as Partial<GameSave>

  return (
    save.version === 1 &&
    typeof save.player?.name === 'string' &&
    typeof save.player?.level === 'number' &&
    typeof save.player?.exp === 'number' &&
    typeof save.player?.rank === 'string' &&
    typeof save.player?.createdAt === 'string' &&
    typeof save.progress?.currentChapter === 'number' &&
    Array.isArray(save.progress?.completedMissions) &&
    typeof save.settings?.soundEnabled === 'boolean'
  )
}

export function createNewGame(name: string): GameSave {
  const playerName = name.trim()

  if (!playerName) {
    throw new Error('Nama pemain tidak boleh kosong.')
  }

  const rank: PlayerRank = 'E'

  return {
    version: 1,
    player: {
      name: playerName,
      level: 1,
      exp: 0,
      rank,
      createdAt: new Date().toISOString(),
    },
    progress: {
      currentChapter: 1,
      completedMissions: [],
    },
    settings: {
      soundEnabled: true,
    },
  }
}

export function saveGame(save: GameSave): void {
  localStorage.setItem(SAVE_KEY, JSON.stringify(save))
}

export function loadGame(): GameSave | null {
  const raw = localStorage.getItem(SAVE_KEY)

  if (!raw) return null

  try {
    const parsed: unknown = JSON.parse(raw)
    return isGameSave(parsed) ? parsed : null
  } catch {
    return null
  }
}

export function deleteGame(): void {
  localStorage.removeItem(SAVE_KEY)
}

export function updateGame(
  updater: (save: GameSave) => GameSave,
): GameSave | null {
  const current = loadGame()

  if (!current) return null

  const updated = updater(current)
  saveGame(updated)

  return updated
}
