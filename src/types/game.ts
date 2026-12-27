export type PlayerRank = 'E' | 'D' | 'C' | 'B' | 'A' | 'S' | 'SS' | 'SSS'

export type QuestStatus =
  | 'available'
  | 'active'
  | 'completed'
  | 'claimed'

export interface StoryState {
  currentSceneId: string | null
  choices: Record<string, string>
  completedSceneIds: string[]
}

export interface DialogueState {
  activeConversationId: string | null
  currentLineIndex: number
  completedConversationIds: string[]
}

export interface QuestState {
  statuses: Record<string, QuestStatus>
}

export interface GameSave {
  version: 2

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

  story: StoryState
  dialogue: DialogueState
  quests: QuestState

  settings: {
    soundEnabled: boolean
  }
}
