import type { GameSave } from '../../types/game'
import { chapter01Dialogues } from '../../data/chapters/chapter01/dialogues'
import { chapter01Scenes } from '../../data/chapters/chapter01/story'
import { chapter01Quests } from '../../data/chapters/chapter01/quests'
import {
  startConversation,
  advanceDialogue,
  completeConversation,
} from '../dialogue/dialogueEngine'
import {
  startScene,
  selectStoryChoice,
  completeScene,
} from '../story/storyEngine'
import { registerQuest } from '../quests/questEngine'

const conversation = chapter01Dialogues[0]
const scene = chapter01Scenes[0]
const missingReceiptQuest = chapter01Quests[0]

export function startChapter01Flow(save: GameSave): GameSave {
  if (save.dialogue.completedConversationIds.includes(conversation.id)) {
    throw new Error('Percakapan Chapter 01 sudah diselesaikan.')
  }

  return startConversation(save, conversation)
}

export function advanceChapter01Flow(save: GameSave): GameSave {
  if (save.dialogue.activeConversationId !== conversation.id) {
    throw new Error('Percakapan Adrian belum aktif.')
  }

  const isLastLine =
    save.dialogue.currentLineIndex === conversation.lines.length - 1

  if (!isLastLine) {
    return advanceDialogue(save, conversation)
  }

  const completedSave = completeConversation(save, conversation)
  return startScene(completedSave, scene)
}

export function chooseChapter01Response(
  save: GameSave,
  choiceId: string,
): GameSave {
  if (save.story.currentSceneId !== scene.id) {
    throw new Error('Adegan cerita Adrian belum aktif.')
  }

  let updatedSave = selectStoryChoice(save, scene, choiceId)
  updatedSave = completeScene(updatedSave, scene)

  const selectedChoice = scene.choices.find(
    (choice) => choice.id === choiceId,
  )

  if (
    selectedChoice?.id === 'choice-b' &&
    updatedSave.quests.statuses[missingReceiptQuest.id] === undefined
  ) {
    updatedSave = registerQuest(updatedSave, missingReceiptQuest)
  }

  return updatedSave
}
