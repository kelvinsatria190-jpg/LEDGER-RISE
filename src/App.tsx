import { useState } from 'react'
import './App.css'

import { chapter01Missions } from './data/chapters/chapter01'
import { chapter01Quests } from './data/chapters/chapter01/quests'
import { missingReceiptCase } from './data/chapters/chapter01/investigations/missingReceipt'
import { useGameSession } from './app/hooks/useGameSession'

import MainMenu from './screens/MainMenu/MainMenu'
import NewGameScreen from './screens/NewGame/NewGameScreen'
import DashboardScreen from './screens/Dashboard/DashboardScreen'
import MissionScreen from './screens/Mission/MissionScreen'
import SettingsScreen from './screens/Settings/SettingsScreen'
import DialogueScreen from './screens/Dialogue/DialogueScreen'
import StoryChoiceScreen from './screens/StoryChoice/StoryChoiceScreen'
import QuestJournalScreen from './screens/QuestJournal/QuestJournalScreen'
import InvestigationScreen from './screens/Investigation/InvestigationScreen'

type Screen =
  | 'menu'
  | 'new-game'
  | 'dashboard'
  | 'settings'
  | 'mission'
  | 'dialogue'
  | 'story-choice'
  | 'quest-journal'
  | 'investigation'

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
    storyFeedback,
    dialogueLine,
    dialogueLineNumber,
    dialogueTotalLines,
    storyScene,
    selectedChoiceId,
    missionCompleted,
    handleNewGame,
    handleContinue,
    handleSoundToggle,
    handleAdvanceDialogue,
    handleChooseStory,
    handleStartMission,
    handleMissionSubmit,
    handleActivateQuest,
    handleClaimQuestReward,
    handleSubmitInvestigation,
    investigationFeedback,
    questFeedback,
    investigationCompleted,
  } = useGameSession()

  function startNewGame() {
    if (handleNewGame()) {
      setScreen('dialogue')
    }
  }

  function continueGame() {
    if (!handleContinue()) return

    if (game?.dialogue.activeConversationId === 'chapter01-adrian-intro') {
      setScreen('dialogue')
    } else if (game?.story.currentSceneId === 'chapter01-adrian-question') {
      setScreen('story-choice')
    } else {
      setScreen('dashboard')
    }
  }

  function advanceDialogue() {
    if (!dialogueLine) return

    const isLastLine = dialogueLineNumber === dialogueTotalLines

    handleAdvanceDialogue()

    if (isLastLine) {
      setScreen('story-choice')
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

      {screen === 'dialogue' && dialogueLine && (
        <DialogueScreen
          speaker={dialogueLine.speaker}
          text={dialogueLine.text}
          lineNumber={dialogueLineNumber}
          totalLines={dialogueTotalLines}
          onAdvance={advanceDialogue}
        />
      )}

      {screen === 'story-choice' && storyScene && (
        <StoryChoiceScreen
          scene={storyScene}
          selectedChoiceId={selectedChoiceId}
          feedback={storyFeedback}
          onChoose={handleChooseStory}
          onContinue={() => setScreen('dashboard')}
        />
      )}

      {screen === 'dashboard' && game && (
        <DashboardScreen
          game={game}
          mission={firstMission}
          missionCompleted={missionCompleted}
          onStartMission={startMission}
          onOpenQuestJournal={() => setScreen('quest-journal')}
          onMainMenu={() => setScreen('menu')}
        />
      )}

      {screen === 'quest-journal' && game && (
        <QuestJournalScreen
          quests={chapter01Quests}
          statuses={game.quests.statuses}
          onActivate={handleActivateQuest}
          onClaimReward={handleClaimQuestReward}
          feedback={questFeedback}
          onStartInvestigation={(questId) => {
            if (questId === 'chapter01-missing-receipt') {
              setScreen('investigation')
            }
          }}
          onBack={() => setScreen('dashboard')}
        />
      )}

      {screen === 'investigation' && game && (
        <InvestigationScreen
          investigation={missingReceiptCase}
          feedback={investigationFeedback}
          completed={investigationCompleted}
          onSubmit={handleSubmitInvestigation}
          onBack={() => setScreen('quest-journal')}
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
