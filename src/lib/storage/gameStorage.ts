import type { GameSave, PlayerRank, QuestStatus } from '../../types/game'

const SAVE_KEY = 'ledger_game_save_v1'

interface LegacyGameSave {
  version: 1
  player: {
    name: string
    level: number
    exp: number
    rank: PlayerRank
    createdAt: string
  }
  progress: {
    currentChapter: number
    completedMissions: string[]
  }
  settings: {
    soundEnabled: boolean
  }
}

const VALID_RANKS: PlayerRank[] = ['E', 'D', 'C', 'B', 'A', 'S', 'SS', 'SSS']

const VALID_QUEST_STATUSES: QuestStatus[] = [
  'available',
  'active',
  'completed',
  'claimed',
]

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

function isStringRecord(value: unknown): value is Record<string, string> {
  return (
    isRecord(value) &&
    Object.values(value).every((item) => typeof item === 'string')
  )
}

function isQuestStatusRecord(value: unknown): value is Record<string, QuestStatus> {
  return (
    isRecord(value) &&
    Object.values(value).every(
      (item) =>
        typeof item === 'string' &&
        VALID_QUEST_STATUSES.includes(item as QuestStatus),
    )
  )
}

function isValidPlayer(value: unknown): value is LegacyGameSave['player'] {
  if (!isRecord(value)) return false

  return (
    typeof value.name === 'string' &&
    Number.isInteger(value.level) &&
    Number(value.level) >= 1 &&
    typeof value.exp === 'number' &&
    Number.isFinite(value.exp) &&
    value.exp >= 0 &&
    typeof value.rank === 'string' &&
    VALID_RANKS.includes(value.rank as PlayerRank) &&
    typeof value.createdAt === 'string'
  )
}

function isValidProgress(value: unknown): value is LegacyGameSave['progress'] {
  if (!isRecord(value)) return false

  return (
    Number.isInteger(value.currentChapter) &&
    Number(value.currentChapter) >= 1 &&
    isStringArray(value.completedMissions)
  )
}

function isValidSettings(value: unknown): value is LegacyGameSave['settings'] {
  return isRecord(value) && typeof value.soundEnabled === 'boolean'
}

function isLegacyGameSave(value: unknown): value is LegacyGameSave {
  if (!isRecord(value)) return false

  return (
    value.version === 1 &&
    isValidPlayer(value.player) &&
    isValidProgress(value.progress) &&
    isValidSettings(value.settings)
  )
}

function isCurrentGameSave(value: unknown): value is GameSave {
  if (!isRecord(value)) return false

  if (
    value.version !== 2 ||
    !isValidPlayer(value.player) ||
    !isValidProgress(value.progress) ||
    !isValidSettings(value.settings)
  ) {
    return false
  }

  if (!isRecord(value.story) || !isRecord(value.dialogue) || !isRecord(value.quests)) {
    return false
  }

  return (
    (value.story.currentSceneId === null ||
      typeof value.story.currentSceneId === 'string') &&
    isStringRecord(value.story.choices) &&
    isStringArray(value.story.completedSceneIds) &&
    (value.dialogue.activeConversationId === null ||
      typeof value.dialogue.activeConversationId === 'string') &&
    Number.isInteger(value.dialogue.currentLineIndex) &&
    Number(value.dialogue.currentLineIndex) >= 0 &&
    isStringArray(value.dialogue.completedConversationIds) &&
    isQuestStatusRecord(value.quests.statuses)
  )
}

function migrateV1ToV2(oldSave: LegacyGameSave): GameSave {
  return {
    version: 2,
    player: { ...oldSave.player },
    progress: {
      currentChapter: oldSave.progress.currentChapter,
      completedMissions: [...oldSave.progress.completedMissions],
    },
    story: {
      currentSceneId: null,
      choices: {},
      completedSceneIds: [],
    },
    dialogue: {
      activeConversationId: null,
      currentLineIndex: 0,
      completedConversationIds: [],
    },
    quests: {
      statuses: {},
    },
    settings: { ...oldSave.settings },
  }
}

export function createNewGame(name: string): GameSave {
  const playerName = name.trim()

  if (!playerName) {
    throw new Error('Nama pemain tidak boleh kosong.')
  }

  const rank: PlayerRank = 'E'

  return {
    version: 2,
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
    story: {
      currentSceneId: null,
      choices: {},
      completedSceneIds: [],
    },
    dialogue: {
      activeConversationId: null,
      currentLineIndex: 0,
      completedConversationIds: [],
    },
    quests: {
      statuses: {},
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

    if (isCurrentGameSave(parsed)) {
      return parsed
    }

    if (isLegacyGameSave(parsed)) {
      const migratedSave = migrateV1ToV2(parsed)
      saveGame(migratedSave)
      return migratedSave
    }

    return null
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
