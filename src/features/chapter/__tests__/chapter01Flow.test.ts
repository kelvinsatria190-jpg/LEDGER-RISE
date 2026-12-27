import { describe, expect, it } from 'vitest'
import { createNewGame } from '../../../lib/storage/gameStorage'
import {
  startChapter01Flow,
  advanceChapter01Flow,
  chooseChapter01Response,
} from '../chapter01Flow'

function reachStoryScene() {
  let save = createNewGame('Ridho')

  save = startChapter01Flow(save)

  for (let i = 0; i < 4; i++) {
    save = advanceChapter01Flow(save)
  }

  return save
}

describe('Chapter 01 Flow', () => {
  it('memulai percakapan Adrian', () => {
    const save = createNewGame('Ridho')
    const result = startChapter01Flow(save)

    expect(result.dialogue.activeConversationId).toBe(
      'chapter01-adrian-intro',
    )
    expect(result.dialogue.currentLineIndex).toBe(0)
  })

  it('berpindah ke adegan cerita setelah seluruh dialog selesai', () => {
    const save = reachStoryScene()

    expect(save.dialogue.activeConversationId).toBeNull()
    expect(save.dialogue.completedConversationIds).toContain(
      'chapter01-adrian-intro',
    )
    expect(save.story.currentSceneId).toBe('chapter01-adrian-question')
  })

  it('membuka quest The Missing Receipt setelah pilihan B', () => {
    const save = reachStoryScene()
    const result = chooseChapter01Response(save, 'choice-b')

    expect(result.story.completedSceneIds).toContain(
      'chapter01-adrian-question',
    )
    expect(result.story.choices['chapter01-adrian-question']).toBe('choice-b')
    expect(result.quests.statuses['chapter01-missing-receipt']).toBe(
      'available',
    )
  })

  it('tidak membuka quest setelah pilihan A atau C', () => {
    for (const choiceId of ['choice-a', 'choice-c']) {
      const save = reachStoryScene()
      const result = chooseChapter01Response(save, choiceId)

      expect(
        result.quests.statuses['chapter01-missing-receipt'],
      ).toBeUndefined()
    }
  })

  it('tidak memberikan EXP hanya karena menyelesaikan cerita', () => {
    const save = reachStoryScene()
    const result = chooseChapter01Response(save, 'choice-b')

    expect(result.player.exp).toBe(save.player.exp)
  })
})
