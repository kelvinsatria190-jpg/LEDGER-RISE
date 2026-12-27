import type { GameSave } from '../../types/game'
import type { Mission } from '../../data/chapters/chapter01'

type DashboardScreenProps = {
  game: GameSave
  mission: Mission
  missionCompleted: boolean
  onStartMission: () => void
  onOpenQuestJournal: () => void
  onMainMenu: () => void
}

function DashboardScreen({
  game,
  mission,
  missionCompleted,
  onStartMission,
  onOpenQuestJournal,
  onMainMenu,
}: DashboardScreenProps) {
  return (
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
        <h3>{mission.title}</h3>
        <p>{mission.description}</p>
        <p>REWARD: {mission.rewardExp} EXP</p>
        <p>
          {missionCompleted ? 'STATUS: COMPLETED' : 'STATUS: AVAILABLE'}
        </p>
        <button onClick={onStartMission}>
          {missionCompleted ? 'REVIEW MISSION' : 'START MISSION'}
        </button>
      </div>

      <button onClick={onOpenQuestJournal}>QUEST JOURNAL</button>
      <button onClick={onMainMenu}>MAIN MENU</button>
    </section>
  )
}

export default DashboardScreen
