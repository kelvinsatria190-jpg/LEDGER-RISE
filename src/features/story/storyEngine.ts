import type { GameSave } from '../../types/game'
import type { StoryScene } from './types'

export function startScene(
  save: GameSave,
  scene: StoryScene,
): GameSave {
  if (!scene.id.trim()) {
    throw new Error('ID adegan tidak boleh kosong.')
  }

  if (scene.chapter !== save.progress.currentChapter) {
    throw new Error('Adegan bukan bagian dari chapter aktif.')
  }

  if (save.story.completedSceneIds.includes(scene.id)) {
    throw new Error('Adegan ini sudah diselesaikan.')
  }

  return {
    ...save,
    story: {
      ...save.story,
      currentSceneId: scene.id,
    },
  }
}

export function selectStoryChoice(
  save: GameSave,
  scene: StoryScene,
  choiceId: string,
): GameSave {
  if (save.story.currentSceneId !== scene.id) {
    throw new Error('Adegan ini belum aktif.')
  }

  const choice = scene.choices.find((item) => item.id === choiceId)

  if (!choice) {
    throw new Error('Pilihan cerita tidak ditemukan.')
  }

  return {
    ...save,
    story: {
      ...save.story,
      choices: {
        ...save.story.choices,
        [scene.id]: choice.id,
      },
    },
  }
}

export function completeScene(
  save: GameSave,
  scene: StoryScene,
): GameSave {
  if (save.story.currentSceneId !== scene.id) {
    throw new Error('Tidak dapat menyelesaikan adegan yang tidak aktif.')
  }

  if (
    scene.choices.length > 0 &&
    !save.story.choices[scene.id]
  ) {
    throw new Error('Pilih respons sebelum menyelesaikan adegan.')
  }

  const completedSceneIds = save.story.completedSceneIds.includes(scene.id)
    ? save.story.completedSceneIds
    : [...save.story.completedSceneIds, scene.id]

  return {
    ...save,
    story: {
      ...save.story,
      currentSceneId: null,
      completedSceneIds,
    },
  }
}

export function getSelectedChoice(
  save: GameSave,
  scene: StoryScene,
) {
  const selectedId = save.story.choices[scene.id]

  return scene.choices.find((choice) => choice.id === selectedId) ?? null
}
