import { useState } from 'react'
import './App.css'
import {
  createNewGame,
  loadGame,
  saveGame,
  updateGame,
} from './lib/storage/gameStorage'
import { completeMission } from './features/progression/mission'
import { chapter01Missions } from './data/chapters/chapter01'
import type { GameSave } from './types/game'

type Screen = 'menu' | 'new-game' | 'dashboard' | 'settings' | 'mission'

const firstMission = chapter01Missions[0]

function App() {
  const [screen, setScreen] = useState<Screen>('menu')
  const [playerName, setPlayerName] = useState('')
  const [game, setGame] = useState<GameSave | null>(() => loadGame())
  const [error, setError] = useState('')
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [feedback, setFeedback] = useState('')

  const missionCompleted =
    game?.progress.completedMissions.includes(firstMission.id) ?? false

  function handleNewGame() {
    if (!playerName.trim()) {
      setError('Masukkan nama karakter terlebih dahulu.')
      return
    }

    if (
      game &&
      !window.confirm('Save lama akan diganti. Lanjutkan membuat game baru?')
    ) {
      return
    }

    try {
      const newSave = createNewGame(playerName)
      saveGame(newSave)
      setGame(newSave)
      setPlayerName('')
      setError('')
      setScreen('dashboard')
    } catch {
      setError('Gagal membuat permainan baru.')
    }
  }

  function handleContinue() {
    const savedGame = loadGame()

    if (!savedGame) {
      setError('Belum ada permainan tersimpan.')
      return
    }

    setGame(savedGame)
    setError('')
    setScreen('dashboard')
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
    setScreen('mission')
  }

  function handleMissionSubmit() {
    if (!game) return

    if (missionCompleted) {
      setFeedback('Misi ini sudah diselesaikan. EXP tidak bisa diperoleh dua kali.')
      return
    }

    if (!selectedAnswer) {
      setFeedback('Pilih salah satu jawaban terlebih dahulu.')
      return
    }

    if (selectedAnswer !== firstMission.correctAnswer) {
      setFeedback('Jawaban belum tepat. Periksa kembali persamaan dasar akuntansi.')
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

  return (
    <main className="game-shell">
      <header className="game-header">
        <span>LEDGER</span>
        <span>RISE OF THE FINANCIAL MIND</span>
      </header>

      {screen === 'menu' && (
        <section className="menu-screen">
          <p className="eyebrow">AURELIA CITY · FINANCIAL RPG</p>
          <h1>LEDGER</h1>
          <p className="subtitle">RISE OF THE FINANCIAL MIND</p>

          <div className="menu-actions">
            <button
              onClick={() => {
                setError('')
                setScreen('new-game')
              }}
            >
              NEW GAME
            </button>

            <button onClick={handleContinue}>CONTINUE</button>

            <button onClick={() => setScreen('settings')}>SETTINGS</button>
          </div>

          {error && <p className="error-message">{error}</p>}

          <p className="version">FOUNDATION BUILD · v0.3</p>
        </section>
      )}

      {screen === 'new-game' && (
        <section className="content-screen">
          <p className="eyebrow">PLAYER REGISTRATION</p>
          <h2>CREATE YOUR CHARACTER</h2>

          <input
            type="text"
            value={playerName}
            onChange={(event) => setPlayerName(event.target.value)}
            placeholder="Masukkan nama karakter"
            maxLength={24}
          />

          {error && <p className="error-message">{error}</p>}

          <button onClick={handleNewGame}>START JOURNEY</button>
          <button onClick={() => setScreen('menu')}>BACK TO MENU</button>
        </section>
      )}

      {screen === 'dashboard' && game && (
        <section className="content-screen">
          <p className="eyebrow">AURELIUS GROUP · PERSONNEL PROFILE</p>
          <h2>WELCOME, {game.player.name.toUpperCase()}</h2>

          <div className="player-panel">
            <p>LEVEL {game.player.level}</p>
            <p>RANK {game.player.rank}</p>
            <p>EXP {game.player.exp}</p>
            <p>CHAPTER {game.progress.currentChapter}</p>
          </div>

          <h2>THE FIRST LEDGER</h2>
          <p>
            Perjalananmu di Aurelia City dimulai. Pelajari prinsip dasar
            akuntansi dan buktikan kemampuanmu sebagai calon profesional
            keuangan.
          </p>

          <div className="mission-card">
            <p className="eyebrow">CHAPTER 01 · FIRST MISSION</p>
            <h3>{firstMission.title}</h3>
            <p>{firstMission.description}</p>
            <p>REWARD: {firstMission.rewardExp} EXP</p>
            <p>{missionCompleted ? 'STATUS: COMPLETED' : 'STATUS: AVAILABLE'}</p>
            <button onClick={handleStartMission}>
              {missionCompleted ? 'REVIEW MISSION' : 'START MISSION'}
            </button>
          </div>

          <button onClick={() => setScreen('menu')}>MAIN MENU</button>
        </section>
      )}

      {screen === 'mission' && game && (
        <section className="content-screen">
          <p className="eyebrow">CHAPTER 01 · THE FIRST LEDGER</p>
          <h2>{firstMission.title}</h2>

          <p>{firstMission.description}</p>

          <div className="mission-question">
            <h3>YOUR CHALLENGE</h3>
            <p>{firstMission.question}</p>

            <div className="answer-list">
              {firstMission.options.map((option) => (
                <label key={option} className="answer-option">
                  <input
                    type="radio"
                    name="mission-answer"
                    value={option}
                    checked={selectedAnswer === option}
                    disabled={missionCompleted}
                    onChange={() => setSelectedAnswer(option)}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </div>

          {missionCompleted && (
            <p className="success-message">MISSION COMPLETED</p>
          )}

          {feedback && (
            <p className={missionCompleted ? 'success-message' : 'error-message'}>
              {feedback}
            </p>
          )}

          {!missionCompleted && (
            <button onClick={handleMissionSubmit}>SUBMIT ANSWER</button>
          )}

          <button onClick={() => setScreen('dashboard')}>
            BACK TO DASHBOARD
          </button>
        </section>
      )}

      {screen === 'settings' && (
        <section className="content-screen">
          <p className="eyebrow">GAME CONFIGURATION</p>
          <h2>SETTINGS</h2>

          {game ? (
            <button onClick={handleSoundToggle}>
              SOUND: {game.settings.soundEnabled ? 'ON' : 'OFF'}
            </button>
          ) : (
            <p>Mulai permainan untuk menyimpan pengaturan.</p>
          )}

          <button onClick={() => setScreen('menu')}>BACK TO MENU</button>
        </section>
      )}
    </main>
  )
}

export default App
