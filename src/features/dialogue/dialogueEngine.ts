import type { GameSave } from '../../types/game'
import type { DialogueConversation, DialogueLine } from './types'

export function startConversation(
  save: GameSave,
  conversation: DialogueConversation,
): GameSave {
  if (!conversation.id.trim()) {
    throw new Error('ID percakapan tidak boleh kosong.')
  }

  if (conversation.chapter !== save.progress.currentChapter) {
    throw new Error('Percakapan bukan bagian dari chapter aktif.')
  }

  if (conversation.lines.length === 0) {
    throw new Error('Percakapan harus memiliki minimal satu dialog.')
  }

  if (conversation.lines.some((line) => !line.id.trim() || !line.text.trim())) {
    throw new Error('Setiap dialog harus memiliki ID dan teks.')
  }

  if (save.dialogue.completedConversationIds.includes(conversation.id)) {
    throw new Error('Percakapan ini sudah diselesaikan.')
  }

  if (save.dialogue.activeConversationId !== null) {
    throw new Error('Masih ada percakapan yang sedang aktif.')
  }

  return {
    ...save,
    dialogue: {
      ...save.dialogue,
      activeConversationId: conversation.id,
      currentLineIndex: 0,
    },
  }
}

export function getCurrentDialogueLine(
  save: GameSave,
  conversation: DialogueConversation,
): DialogueLine | null {
  if (save.dialogue.activeConversationId !== conversation.id) {
    return null
  }

  return conversation.lines[save.dialogue.currentLineIndex] ?? null
}

export function advanceDialogue(
  save: GameSave,
  conversation: DialogueConversation,
): GameSave {
  if (save.dialogue.activeConversationId !== conversation.id) {
    throw new Error('Percakapan ini belum aktif.')
  }

  const nextIndex = save.dialogue.currentLineIndex + 1

  if (nextIndex >= conversation.lines.length) {
    throw new Error('Dialog sudah mencapai akhir percakapan.')
  }

  return {
    ...save,
    dialogue: {
      ...save.dialogue,
      currentLineIndex: nextIndex,
    },
  }
}

export function completeConversation(
  save: GameSave,
  conversation: DialogueConversation,
): GameSave {
  if (save.dialogue.activeConversationId !== conversation.id) {
    throw new Error('Percakapan ini belum aktif.')
  }

  const isLastLine =
    save.dialogue.currentLineIndex === conversation.lines.length - 1

  if (!isLastLine) {
    throw new Error('Selesaikan seluruh dialog sebelum mengakhiri percakapan.')
  }

  const completedConversationIds =
    save.dialogue.completedConversationIds.includes(conversation.id)
      ? save.dialogue.completedConversationIds
      : [...save.dialogue.completedConversationIds, conversation.id]

  return {
    ...save,
    dialogue: {
      ...save.dialogue,
      activeConversationId: null,
      currentLineIndex: 0,
      completedConversationIds,
    },
  }
}
