import { useState } from 'react'
import {
  createNewGame,
  loadGame,
  saveGame,
  updateGame,
} from '../../lib/storage/gameStorage'
import { completeMission } from '../../features/progression/mission'
import { chapter01Missions } from '../../data/chapters/chapter01'
import type { GameSave } from '../../types/game'

const firstMission = chapter01Missions[0]

export function useGameSession() {
  const [playerName, setPlayerName] = useState('')
  const [game, setGame] = useState<GameSave | null>(() => loadGame())
  const [error, setError] = useState('')
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [feedback, setFeedback] = useState('')

  const missionCompleted =
    game?.progress.completedMissions.includes(firstMission.id) ?? false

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
      saveGame(newSave)
      setGame(newSave)
      setPlayerName('')
      setError('')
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
        saveGame(result.save)
        setGame(result.save)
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
    missionCompleted,
    handleNewGame,
    handleContinue,
    handleSoundToggle,
    handleStartMission,
    handleMissionSubmit,
  }
}
