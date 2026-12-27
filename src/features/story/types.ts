export interface StoryChoice {
  id: string
  text: string
  nextSceneId: string | null
}

export interface StoryScene {
  id: string
  chapter: number
  title: string
  choices: StoryChoice[]
}
