import { describe, expect, it } from 'vitest'
import { createNewGame } from '../../../lib/storage/gameStorage'
import {
  completeScene,
  getSelectedChoice,
  selectStoryChoice,
  startScene,
} from '../storyEngine'
import type { StoryScene } from '../types'

const scene: StoryScene = {
  id: 'chapter01-scene01',
  chapter: 1,
  title: 'A Question from Adrian',
  choices: [
    {
      id: 'answer-a',
      text: 'Karena semua transaksi harus menghasilkan keuntungan.',
      nextSceneId: 'chapter01-scene02a',
    },
    {
      id: 'answer-b',
      text: 'Karena transaksi dicatat dengan benar dan dapat dibuktikan.',
      nextSceneId: 'chapter01-scene02b',
    },
  ],
}

describe('LEDGER Story Engine', () => {
  it('memulai adegan cerita', () => {
    const save = createNewGame('Player')
    const updated = startScene(save, scene)

    expect(updated.story.currentSceneId).toBe(scene.id)
    expect(save.story.currentSceneId).toBeNull()
  })

  it('menolak adegan dari chapter yang berbeda', () => {
    const save = createNewGame('Player')

    expect(() =>
      startScene(save, { ...scene, chapter: 2 }),
    ).toThrow()
  })

  it('menyimpan pilihan pemain', () => {
    const started = startScene(createNewGame('Player'), scene)
    const updated = selectStoryChoice(started, scene, 'answer-b')

    expect(updated.story.choices[scene.id]).toBe('answer-b')
    expect(getSelectedChoice(updated, scene)?.id).toBe('answer-b')
  })

  it('menolak pilihan yang tidak tersedia', () => {
    const started = startScene(createNewGame('Player'), scene)

    expect(() =>
      selectStoryChoice(started, scene, 'answer-x'),
    ).toThrow()
  })

  it('menolak pilihan pada adegan yang belum aktif', () => {
    const save = createNewGame('Player')

    expect(() =>
      selectStoryChoice(save, scene, 'answer-a'),
    ).toThrow()
  })

  it('menolak menyelesaikan adegan sebelum pemain memilih', () => {
    const started = startScene(createNewGame('Player'), scene)

    expect(() => completeScene(started, scene)).toThrow()
  })

  it('menyelesaikan adegan dan menyimpan progres', () => {
    const started = startScene(createNewGame('Player'), scene)
    const chosen = selectStoryChoice(started, scene, 'answer-b')
    const completed = completeScene(chosen, scene)

    expect(completed.story.currentSceneId).toBeNull()
    expect(completed.story.completedSceneIds).toContain(scene.id)
    expect(completed.story.choices[scene.id]).toBe('answer-b')
  })

  it('tidak menggandakan catatan adegan yang selesai', () => {
    const started = startScene(createNewGame('Player'), scene)
    const chosen = selectStoryChoice(started, scene, 'answer-a')
    const completed = completeScene(chosen, scene)

    expect(completed.story.completedSceneIds).toHaveLength(1)
  })

  it('menolak memulai ulang adegan yang sudah selesai', () => {
    const started = startScene(createNewGame('Player'), scene)
    const chosen = selectStoryChoice(started, scene, 'answer-a')
    const completed = completeScene(chosen, scene)

    expect(() => startScene(completed, scene)).toThrow()
  })
})
