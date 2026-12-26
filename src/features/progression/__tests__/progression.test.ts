import { describe, expect, it } from 'vitest'
import { createNewGame } from '../../../lib/storage/gameStorage'
import {
  getRankForLevel,
  getRequiredExp,
  grantExp,
} from '../progression'

describe('LEDGER Progression System', () => {
  it('menghitung kebutuhan EXP berdasarkan level', () => {
    expect(getRequiredExp(1)).toBe(100)
    expect(getRequiredExp(2)).toBe(200)
    expect(getRequiredExp(5)).toBe(500)
  })

  it('memberikan EXP tanpa menaikkan level jika belum cukup', () => {
    const save = createNewGame('Player')
    const result = grantExp(save, 50)

    expect(result.player.level).toBe(1)
    expect(result.player.exp).toBe(50)
  })

  it('menaikkan level ketika EXP mencukupi', () => {
    const save = createNewGame('Player')
    const result = grantExp(save, 100)

    expect(result.player.level).toBe(2)
    expect(result.player.exp).toBe(0)
  })

  it('menghitung sisa EXP setelah naik level', () => {
    const save = createNewGame('Player')
    const result = grantExp(save, 150)

    expect(result.player.level).toBe(2)
    expect(result.player.exp).toBe(50)
  })

  it('memperbarui rank berdasarkan level baru', () => {
    const save = createNewGame('Player')
    const result = grantExp(save, 1000)

    expect(result.player.level).toBe(5)
    expect(result.player.rank).toBe('D')
  })

  it('menentukan rank SSS mulai level 75', () => {
    expect(getRankForLevel(75)).toBe('SSS')
  })

  it('menolak pemberian EXP yang tidak valid', () => {
    const save = createNewGame('Player')

    expect(() => grantExp(save, 0)).toThrow()
    expect(() => grantExp(save, -10)).toThrow()
  })

  it('tidak mengubah data save asli', () => {
    const save = createNewGame('Player')
    grantExp(save, 100)

    expect(save.player.level).toBe(1)
    expect(save.player.exp).toBe(0)
  })
})
