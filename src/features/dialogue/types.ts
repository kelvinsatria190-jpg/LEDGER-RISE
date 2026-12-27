export interface DialogueLine {
  id: string
  speaker: string
  text: string
}

export interface DialogueConversation {
  id: string
  chapter: number
  lines: DialogueLine[]
}
