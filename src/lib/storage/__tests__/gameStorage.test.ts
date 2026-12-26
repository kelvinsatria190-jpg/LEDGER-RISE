// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import {
  createNewGame,
  deleteGame,
  loadGame,
  saveGame,
} from '../gameStorage'

afterEach(() => {
  deleteGame()
})

describe('LEDGER Game Storage', () => {
  it('membuat profil pemain baru dengan data awal yang benar', () => {
    const save = createNewGame('Ridho')

    expect(save.player.name).toBe('Ridho')
    expect(save.player.level).toBe(1)
    expect(save.player.exp).toBe(0)
    expect(save.player.rank).toBe('E')
    expect(save.progress.currentChapter).toBe(1)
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
})
