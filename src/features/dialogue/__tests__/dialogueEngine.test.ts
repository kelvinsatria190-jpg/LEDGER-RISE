import { describe, expect, it } from 'vitest'
import { createNewGame } from '../../../lib/storage/gameStorage'
import {
  advanceDialogue,
  completeConversation,
  getCurrentDialogueLine,
  startConversation,
} from '../dialogueEngine'
import type { DialogueConversation } from '../types'

const conversation: DialogueConversation = {
  id: 'chapter01-adrian-intro',
  chapter: 1,
  lines: [
    {
      id: 'line-01',
      speaker: 'Adrian',
      text: 'Selamat datang di Aurelius Group.',
    },
    {
      id: 'line-02',
      speaker: 'Adrian',
      text: 'Hari ini kita akan belajar persamaan akuntansi.',
    },
    {
      id: 'line-03',
      speaker: 'Protagonis',
      text: 'Saya siap memulai.',
    },
  ],
}

describe('LEDGER Dialogue Engine', () => {
  it('memulai percakapan dari dialog pertama', () => {
    const save = createNewGame('Player')
    const updated = startConversation(save, conversation)

    expect(updated.dialogue.activeConversationId).toBe(conversation.id)
    expect(updated.dialogue.currentLineIndex).toBe(0)
  })

  it('menolak percakapan dari chapter berbeda', () => {
    const save = createNewGame('Player')

    expect(() =>
      startConversation(save, { ...conversation, chapter: 2 }),
    ).toThrow()
  })

  it('menolak percakapan tanpa dialog', () => {
    const save = createNewGame('Player')

    expect(() =>
      startConversation(save, { ...conversation, lines: [] }),
    ).toThrow()
  })

  it('menampilkan dialog sesuai posisi saat ini', () => {
    const started = startConversation(createNewGame('Player'), conversation)

    expect(getCurrentDialogueLine(started, conversation)?.speaker).toBe('Adrian')
    expect(getCurrentDialogueLine(started, conversation)?.id).toBe('line-01')
  })

  it('melanjutkan dialog ke baris berikutnya', () => {
    const started = startConversation(createNewGame('Player'), conversation)
    const updated = advanceDialogue(started, conversation)

    expect(updated.dialogue.currentLineIndex).toBe(1)
    expect(getCurrentDialogueLine(updated, conversation)?.id).toBe('line-02')
  })

  it('menolak melanjutkan percakapan yang tidak aktif', () => {
    const save = createNewGame('Player')

    expect(() => advanceDialogue(save, conversation)).toThrow()
  })

  it('menolak menyelesaikan percakapan sebelum dialog terakhir', () => {
    const started = startConversation(createNewGame('Player'), conversation)

    expect(() => completeConversation(started, conversation)).toThrow()
  })

  it('menyelesaikan percakapan setelah dialog terakhir', () => {
    let save = startConversation(createNewGame('Player'), conversation)

    save = advanceDialogue(save, conversation)
    save = advanceDialogue(save, conversation)
    save = completeConversation(save, conversation)

    expect(save.dialogue.activeConversationId).toBeNull()
    expect(save.dialogue.currentLineIndex).toBe(0)
    expect(save.dialogue.completedConversationIds).toContain(conversation.id)
  })

  it('menolak memulai kembali percakapan yang sudah selesai', () => {
    let save = startConversation(createNewGame('Player'), conversation)

    save = advanceDialogue(save, conversation)
    save = advanceDialogue(save, conversation)
    save = completeConversation(save, conversation)

    expect(() => startConversation(save, conversation)).toThrow()
  })
})
