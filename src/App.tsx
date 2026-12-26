import { useState } from 'react'
import './App.css'

import { chapter01Missions } from './data/chapters/chapter01'
import { useGameSession } from './app/hooks/useGameSession'

import MainMenu from './screens/MainMenu/MainMenu'
import NewGameScreen from './screens/NewGame/NewGameScreen'
import DashboardScreen from './screens/Dashboard/DashboardScreen'
import MissionScreen from './screens/Mission/MissionScreen'
import SettingsScreen from './screens/Settings/SettingsScreen'

type Screen = 'menu' | 'new-game' | 'dashboard' | 'settings' | 'mission'

const firstMission = chapter01Missions[0]

function App() {
  const [screen, setScreen] = useState<Screen>('menu')

  const {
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
  } = useGameSession()

  function startNewGame() {
    if (handleNewGame()) {
      setScreen('dashboard')
    }
  }

  function continueGame() {
    if (handleContinue()) {
      setScreen('dashboard')
    }
  }

  function startMission() {
    handleStartMission()
    setScreen('mission')
  }

  return (
    <main className="game-shell">
      {screen !== 'menu' && (
        <header className="game-header">
          <span>LEDGER</span>
          <span>RISE OF THE FINANCIAL MIND</span>
        </header>
      )}

      {screen === 'menu' && (
        <MainMenu
          hasSave={Boolean(game)}
          onNewGame={() => {
            setError('')
            setScreen('new-game')
          }}
          onContinue={continueGame}
          onSettings={() => {
            setError('')
            setScreen('settings')
          }}
          error={error}
        />
      )}

      {screen === 'new-game' && (
        <NewGameScreen
          playerName={playerName}
          onPlayerNameChange={setPlayerName}
          onSubmit={startNewGame}
          onBack={() => {
            setError('')
            setScreen('menu')
          }}
          error={error}
        />
      )}

      {screen === 'dashboard' && game && (
        <DashboardScreen
          game={game}
          mission={firstMission}
          missionCompleted={missionCompleted}
          onStartMission={startMission}
          onMainMenu={() => setScreen('menu')}
        />
      )}

      {screen === 'mission' && game && (
        <MissionScreen
          mission={firstMission}
          selectedAnswer={selectedAnswer}
          feedback={feedback}
          missionCompleted={missionCompleted}
          onAnswerChange={setSelectedAnswer}
          onSubmit={handleMissionSubmit}
          onBack={() => setScreen('dashboard')}
        />
      )}

      {screen === 'settings' && (
        <SettingsScreen
          game={game}
          onSoundToggle={handleSoundToggle}
          onBack={() => setScreen('menu')}
        />
      )}
    </main>
  )
}

export default App
