export type QuestType =
  | 'main'
  | 'side'
  | 'investigation'
  | 'challenge'
  | 'special'

export interface QuestDefinition {
  id: string
  chapter: number
  type: QuestType
  title: string
  description: string
  rewardExp: number
}
