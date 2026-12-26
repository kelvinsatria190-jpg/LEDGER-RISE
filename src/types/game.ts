export type PlayerRank = 'E' | 'D' | 'C' | 'B' | 'A' | 'S' | 'SS' | 'SSS'

export interface GameSave {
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
