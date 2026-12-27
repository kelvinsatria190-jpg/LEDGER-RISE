import { describe, expect, it } from 'vitest'
import { chapter01Scenes } from '../story'
import { chapter01Dialogues } from '../dialogues'
import { chapter01Quests } from '../quests'

describe('LEDGER Chapter 01 Data', () => {
  it('memiliki adegan cerita yang valid', () => {
    expect(chapter01Scenes).toHaveLength(1)
    expect(chapter01Scenes[0].id).toBe('chapter01-adrian-question')
    expect(chapter01Scenes[0].chapter).toBe(1)
  })

  it('memiliki pilihan jawaban B yang benar', () => {
    const scene = chapter01Scenes[0]
    const choice = scene.choices.find((item) => item.id === 'choice-b')

    expect(choice).toBeDefined()
    expect(choice?.text).toContain('dicatat dengan benar')
  })

  it('memiliki percakapan Adrian yang valid', () => {
    expect(chapter01Dialogues).toHaveLength(1)
    expect(chapter01Dialogues[0].id).toBe('chapter01-adrian-intro')
    expect(chapter01Dialogues[0].lines.length).toBeGreaterThan(0)
  })

  it('memiliki quest investigasi The Missing Receipt', () => {
    const quest = chapter01Quests[0]

    expect(quest.id).toBe('chapter01-missing-receipt')
    expect(quest.type).toBe('investigation')
    expect(quest.rewardExp).toBe(75)
  })

  it('tidak memiliki ID dialog, pilihan, atau quest duplikat', () => {
    const lineIds = chapter01Dialogues[0].lines.map((line) => line.id)
    const choiceIds = chapter01Scenes[0].choices.map((choice) => choice.id)
    const questIds = chapter01Quests.map((quest) => quest.id)

    expect(new Set(lineIds).size).toBe(lineIds.length)
    expect(new Set(choiceIds).size).toBe(choiceIds.length)
    expect(new Set(questIds).size).toBe(questIds.length)
  })
})
