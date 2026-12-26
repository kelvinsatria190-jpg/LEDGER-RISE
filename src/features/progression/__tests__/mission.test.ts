import { describe, expect, it } from 'vitest'
import { createNewGame } from '../../../lib/storage/gameStorage'
import { completeMission } from '../mission'

describe('LEDGER Mission System', () => {
  it('memberikan EXP ketika misi selesai', () => {
    const save = createNewGame('Player')
    const result = completeMission(save, 'mission-001', 50)

    expect(result.save.player.exp).toBe(50)
    expect(result.newlyCompleted).toBe(true)
  })

  it('mencatat misi yang telah diselesaikan', () => {
    const save = createNewGame('Player')
    const result = completeMission(save, 'mission-001', 50)

    expect(result.save.progress.completedMissions)
      .toContain('mission-001')
  })

  it('tidak memberikan EXP dua kali untuk misi yang sama', () => {
    const save = createNewGame('Player')
    const first = completeMission(save, 'mission-001', 50)
    const second = completeMission(first.save, 'mission-001', 50)

    expect(second.save.player.exp).toBe(50)
    expect(second.newlyCompleted).toBe(false)
  })

  it('menaikkan level jika hadiah EXP mencukupi', () => {
    const save = createNewGame('Player')
    const result = completeMission(save, 'mission-001', 100)

    expect(result.save.player.level).toBe(2)
    expect(result.save.player.exp).toBe(0)
  })

  it('menolak ID misi kosong', () => {
    const save = createNewGame('Player')

    expect(() => completeMission(save, '  ', 50)).toThrow()
  })

  it('tidak mengubah save asli', () => {
    const save = createNewGame('Player')
    completeMission(save, 'mission-001', 50)

    expect(save.player.exp).toBe(0)
    expect(save.progress.completedMissions).toHaveLength(0)
  })
})
