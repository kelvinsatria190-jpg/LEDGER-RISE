import { describe, expect, it } from 'vitest'
import { createNewGame } from '../../../lib/storage/gameStorage'
import {
  activateQuest,
  claimQuestReward,
  completeQuest,
  getQuestStatus,
  registerQuest,
} from '../questEngine'
import type { QuestDefinition } from '../types'

const quest: QuestDefinition = {
  id: 'chapter01-missing-receipt',
  chapter: 1,
  type: 'investigation',
  title: 'The Missing Receipt',
  description: 'Selidiki dokumen transaksi yang belum ditemukan.',
  rewardExp: 75,
}

function createRegisteredQuest() {
  return registerQuest(createNewGame('Player'), quest)
}

describe('LEDGER Quest Engine', () => {
  it('mendaftarkan quest dengan status available', () => {
    const save = createRegisteredQuest()

    expect(getQuestStatus(save, quest.id)).toBe('available')
  })

  it('menolak mendaftarkan quest yang sama dua kali', () => {
    const save = createRegisteredQuest()

    expect(() => registerQuest(save, quest)).toThrow()
  })

  it('menolak quest dari chapter berbeda', () => {
    const save = createNewGame('Player')

    expect(() =>
      registerQuest(save, { ...quest, chapter: 2 }),
    ).toThrow()
  })

  it('menolak reward EXP negatif atau tidak valid', () => {
    const save = createNewGame('Player')

    expect(() =>
      registerQuest(save, { ...quest, rewardExp: -10 }),
    ).toThrow()

    expect(() =>
      registerQuest(save, { ...quest, rewardExp: 2.5 }),
    ).toThrow()
  })

  it('mengaktifkan quest yang tersedia', () => {
    const save = createRegisteredQuest()
    const updated = activateQuest(save, quest.id)

    expect(getQuestStatus(updated, quest.id)).toBe('active')
  })

  it('menolak mengaktifkan quest yang belum terdaftar', () => {
    const save = createNewGame('Player')

    expect(() => activateQuest(save, quest.id)).toThrow()
  })

  it('menyelesaikan quest yang sedang aktif', () => {
    const registered = createRegisteredQuest()
    const active = activateQuest(registered, quest.id)
    const completed = completeQuest(active, quest.id)

    expect(getQuestStatus(completed, quest.id)).toBe('completed')
  })

  it('menolak menyelesaikan quest yang belum aktif', () => {
    const save = createRegisteredQuest()

    expect(() => completeQuest(save, quest.id)).toThrow()
  })

  it('memberikan EXP saat hadiah diklaim', () => {
    const registered = createRegisteredQuest()
    const active = activateQuest(registered, quest.id)
    const completed = completeQuest(active, quest.id)
    const claimed = claimQuestReward(completed, quest)

    expect(claimed.player.exp).toBe(75)
    expect(getQuestStatus(claimed, quest.id)).toBe('claimed')
  })

  it('mencegah klaim hadiah dan EXP berulang', () => {
    const registered = createRegisteredQuest()
    const active = activateQuest(registered, quest.id)
    const completed = completeQuest(active, quest.id)
    const claimed = claimQuestReward(completed, quest)

    expect(() => claimQuestReward(claimed, quest)).toThrow()
    expect(claimed.player.exp).toBe(75)
  })

  it('tidak mengubah save lama ketika membuat perubahan status', () => {
    const original = createRegisteredQuest()
    const updated = activateQuest(original, quest.id)

    expect(original.quests.statuses[quest.id]).toBe('available')
    expect(updated.quests.statuses[quest.id]).toBe('active')
  })
})
