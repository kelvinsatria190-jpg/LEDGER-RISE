import { useState } from 'react'
import {
  createNewGame,
  loadGame,
  saveGame,
  updateGame,
} from '../../lib/storage/gameStorage'

import { completeMission } from '../../features/progression/mission'
import { activateQuest, claimQuestReward, completeQuest } from '../../features/quests/questEngine'
import { evaluateInvestigation } from '../../features/investigation/investigationEngine'
import { missingReceiptCase } from '../../data/chapters/chapter01/investigations/missingReceipt'
import { chapter01Quests } from '../../data/chapters/chapter01/quests'
import { chapter01Missions } from '../../data/chapters/chapter01'
import { chapter01Dialogues } from '../../data/chapters/chapter01/dialogues'
import { chapter01Scenes } from '../../data/chapters/chapter01/story'

import {
  startChapter01Flow,
  advanceChapter01Flow,
  chooseChapter01Response,
} from '../../features/chapter/chapter01Flow'

import { getCurrentDialogueLine } from '../../features/dialogue/dialogueEngine'
import type { GameSave } from '../../types/game'

const firstMission = chapter01Missions[0]
const firstDialogue = chapter01Dialogues[0]
const firstScene = chapter01Scenes[0]

export function useGameSession() {
  const [playerName, setPlayerName] = useState('')
  const [game, setGame] = useState<GameSave | null>(() => loadGame())
  const [error, setError] = useState('')
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [feedback, setFeedback] = useState('')
  const [storyFeedback, setStoryFeedback] = useState('')
  const [investigationFeedback, setInvestigationFeedback] = useState('')
  const [questFeedback, setQuestFeedback] = useState('')

  const missionCompleted =
    game?.progress.completedMissions.includes(firstMission.id) ?? false

  const dialogueLine = game
    ? getCurrentDialogueLine(game, firstDialogue)
    : null

  const storyScene =
    game?.story.currentSceneId === firstScene.id ? firstScene : null

  const selectedChoiceId = game?.story.choices[firstScene.id] ?? null

  function persistGame(updatedGame: GameSave) {
    saveGame(updatedGame)
    setGame(updatedGame)
  }

  function handleNewGame(): boolean {
    if (!playerName.trim()) {
      setError('Masukkan nama karakter terlebih dahulu.')
      return false
    }

    if (
      game &&
      !window.confirm('Save lama akan diganti. Lanjutkan membuat game baru?')
    ) {
      return false
    }

    try {
      const newSave = createNewGame(playerName)
      const startedSave = startChapter01Flow(newSave)

      persistGame(startedSave)
      setPlayerName('')
      setError('')
      setFeedback('')
      setStoryFeedback('')
      return true
    } catch {
      setError('Gagal membuat permainan baru.')
      return false
    }
  }

  function handleContinue(): boolean {
    const savedGame = loadGame()

    if (!savedGame) {
      setError('Belum ada permainan tersimpan.')
      return false
    }

    setGame(savedGame)
    setError('')
    setFeedback('')
    setStoryFeedback('')
    return true
  }

  function handleSoundToggle() {
    const updated = updateGame((save) => ({
      ...save,
      settings: {
        ...save.settings,
        soundEnabled: !save.settings.soundEnabled,
      },
    }))

    if (updated) setGame(updated)
  }

  function handleAdvanceDialogue() {
    if (!game) return

    try {
      const updatedGame = advanceChapter01Flow(game)
      persistGame(updatedGame)
      setError('')
    } catch {
      setError('Dialog tidak dapat dilanjutkan. Coba kembali.')
    }
  }

  function handleChooseStory(choiceId: string) {
    if (!game) return

    try {
      const updatedGame = chooseChapter01Response(game, choiceId)
      persistGame(updatedGame)

      if (choiceId === 'choice-b') {
        setStoryFeedback(
          'Adrian mengangguk. Kepercayaan mulai tumbuh. Quest baru terbuka: The Missing Receipt.',
        )
      } else if (choiceId === 'choice-a') {
        setStoryFeedback(
          'Adrian menjelaskan bahwa akuntansi tidak hanya menghitung keuntungan, tetapi juga mencatat dan membuktikan transaksi.',
        )
      } else {
        setStoryFeedback(
          'Adrian mengingatkan bahwa laporan keuangan harus didukung bukti transaksi yang dapat diperiksa.',
        )
      }

      setError('')
    } catch {
      setError('Pilihan cerita tidak dapat diproses.')
    }
  }

  function handleActivateQuest(questId: string) {
    if (!game) return

    const quest = chapter01Quests.find((item) => item.id === questId)
    if (!quest) {
      setError('Quest tidak ditemukan.')
      return
    }

    try {
      const updatedGame = activateQuest(game, questId)
      persistGame(updatedGame)
      setError('')
    } catch {
      setError('Quest tidak dapat diaktifkan. Periksa status quest.')
    }
  }

  function handleClaimQuestReward(questId: string) {
    if (!game) return

    const quest = chapter01Quests.find((item) => item.id === questId)
    if (!quest) {
      setQuestFeedback('Quest tidak ditemukan.')
      return
    }

    try {
      const updatedGame = claimQuestReward(game, quest)
      persistGame(updatedGame)
      setQuestFeedback(
        `REWARD CLAIMED · ${quest.rewardExp} EXP berhasil ditambahkan.`,
      )
      setError('')
    } catch (error) {
      setQuestFeedback(
        error instanceof Error
          ? error.message
          : 'Reward gagal diklaim. Silakan coba kembali.',
      )
    }
  }

  function handleSubmitInvestigation(documentId: string, reasonId: string) {
    if (!game) return

    const questId = 'chapter01-missing-receipt'
    const status = game.quests.statuses[questId]

    if (status !== 'active') {
      setInvestigationFeedback('Quest harus aktif sebelum investigasi dilakukan.')
      return
    }

    const result = evaluateInvestigation(missingReceiptCase, {
      documentId,
      reasonId,
    })

    setInvestigationFeedback(result.feedback)

    if (!result.correct) return

    try {
      const updatedGame = completeQuest(game, questId)
      persistGame(updatedGame)
      setInvestigationFeedback(
        result.feedback + ' Investigasi selesai. Reward dapat diklaim melalui Quest Journal.',
      )
    } catch {
      setInvestigationFeedback('Investigasi gagal disimpan. Silakan coba kembali.')
    }
  }

  function handleStartMission() {
    setSelectedAnswer('')
    setFeedback('')
  }

  function handleMissionSubmit() {
    if (!game) return

    if (missionCompleted) {
      setFeedback(
        'Misi ini sudah diselesaikan. EXP tidak bisa diperoleh dua kali.',
      )
      return
    }

    if (!selectedAnswer) {
      setFeedback('Pilih salah satu jawaban terlebih dahulu.')
      return
    }

    if (selectedAnswer !== firstMission.correctAnswer) {
      setFeedback(
        'Jawaban belum tepat. Periksa kembali persamaan dasar akuntansi.',
      )
      return
    }

    try {
      const result = completeMission(
        game,
        firstMission.id,
        firstMission.rewardExp,
      )

      if (result.newlyCompleted) {
        persistGame(result.save)
        setFeedback(
          `BENAR! Misi selesai. Kamu memperoleh ${firstMission.rewardExp} EXP.`,
        )
      }
    } catch {
      setFeedback('Terjadi kesalahan saat menyelesaikan misi.')
    }
  }

  return {
    playerName,
    setPlayerName,
    game,
    error,
    setError,
    selectedAnswer,
    setSelectedAnswer,
    feedback,
    storyFeedback,
    dialogueLine,
    dialogueLineNumber: game ? game.dialogue.currentLineIndex + 1 : 0,
    dialogueTotalLines: firstDialogue.lines.length,
    storyScene,
    selectedChoiceId,
    missionCompleted,
    handleNewGame,
    handleContinue,
    handleSoundToggle,
    handleAdvanceDialogue,
    handleChooseStory,
    handleActivateQuest,
    handleClaimQuestReward,
    handleSubmitInvestigation,
    investigationFeedback,
    questFeedback,
    investigationCompleted:
      game?.quests.statuses['chapter01-missing-receipt'] === 'completed' ||
      game?.quests.statuses['chapter01-missing-receipt'] === 'claimed',
    handleStartMission,
    handleMissionSubmit,
  }
}
