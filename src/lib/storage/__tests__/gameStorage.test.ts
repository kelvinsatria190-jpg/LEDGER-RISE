// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import {
  createNewGame,
  deleteGame,
  loadGame,
  saveGame,
} from '../gameStorage'

const SAVE_KEY = 'ledger_game_save_v1'

afterEach(() => {
  deleteGame()
})

describe('LEDGER Game Storage', () => {
  it('membuat profil pemain baru dengan struktur Save v2', () => {
    const save = createNewGame('Ridho')

    expect(save.version).toBe(2)
    expect(save.player.name).toBe('Ridho')
    expect(save.player.level).toBe(1)
    expect(save.player.exp).toBe(0)
    expect(save.player.rank).toBe('E')
    expect(save.progress.currentChapter).toBe(1)
    expect(save.story).toEqual({
      currentSceneId: null,
      choices: {},
      completedSceneIds: [],
    })
    expect(save.dialogue).toEqual({
      activeConversationId: null,
      currentLineIndex: 0,
      completedConversationIds: [],
    })
    expect(save.quests.statuses).toEqual({})
  })

  it('menolak nama pemain kosong', () => {
    expect(() => createNewGame('   ')).toThrow()
  })

  it('menyimpan dan membaca data pemain', () => {
    const save = createNewGame('Player One')

    saveGame(save)

    expect(loadGame()).toEqual(save)
  })

  it('mengembalikan null jika belum ada save', () => {
    expect(loadGame()).toBeNull()
  })

  it('menghapus data save', () => {
    saveGame(createNewGame('Player One'))

    deleteGame()

    expect(loadGame()).toBeNull()
  })

  it('memigrasikan Save v1 ke v2 tanpa kehilangan progres pemain', () => {
    const legacySave = {
      version: 1,
      player: {
        name: 'Player Lama',
        level: 4,
        exp: 125,
        rank: 'D',
        createdAt: '2026-12-20T10:00:00.000Z',
      },
      progress: {
        currentChapter: 2,
        completedMissions: ['chapter01-mission01', 'chapter01-mission02'],
      },
      settings: {
        soundEnabled: false,
      },
    }

    localStorage.setItem(SAVE_KEY, JSON.stringify(legacySave))

    const migrated = loadGame()

    expect(migrated).not.toBeNull()
    expect(migrated?.version).toBe(2)
    expect(migrated?.player).toEqual(legacySave.player)
    expect(migrated?.progress).toEqual(legacySave.progress)
    expect(migrated?.settings).toEqual(legacySave.settings)
    expect(migrated?.story.currentSceneId).toBeNull()
    expect(migrated?.story.choices).toEqual({})
    expect(migrated?.story.completedSceneIds).toEqual([])
    expect(migrated?.dialogue.activeConversationId).toBeNull()
    expect(migrated?.dialogue.currentLineIndex).toBe(0)
    expect(migrated?.dialogue.completedConversationIds).toEqual([])
    expect(migrated?.quests.statuses).toEqual({})

    const stored = JSON.parse(localStorage.getItem(SAVE_KEY)!)

    expect(stored.version).toBe(2)
    expect(stored.player.name).toBe('Player Lama')
  })

  it('menolak data save yang tidak valid', () => {
    localStorage.setItem(
      SAVE_KEY,
      JSON.stringify({
        version: 1,
        player: { name: 'Invalid' },
      }),
    )

    expect(loadGame()).toBeNull()
  })
})
