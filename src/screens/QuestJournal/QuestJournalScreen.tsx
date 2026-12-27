import GameButton from '../../components/ui/GameButton'
import GlassPanel from '../../components/ui/GlassPanel'
import type { QuestDefinition } from '../../features/quests/types'
import type { QuestStatus } from '../../types/game'

type QuestJournalScreenProps = {
  quests: QuestDefinition[]
  statuses: Record<string, QuestStatus>
  onActivate: (questId: string) => void
  onStartInvestigation: (questId: string) => void
  onClaimReward: (questId: string) => void
  feedback: string
  onBack: () => void
}

function QuestJournalScreen({
  quests,
  statuses,
  onActivate,
  onStartInvestigation,
  onClaimReward,
  feedback,
  onBack,
}: QuestJournalScreenProps) {
  return (
    <section className="content-screen">
      <p className="eyebrow">AURELIUS GROUP · MISSION DATABASE</p>
      <h2>QUEST JOURNAL</h2>

      {quests.map((quest) => {
        const status = statuses[quest.id]

        return (
          <GlassPanel key={quest.id} accent="gold">
            <p className="eyebrow">
              CHAPTER {String(quest.chapter).padStart(2, '0')} · {quest.type.toUpperCase()}
            </p>

            <h3>{quest.title}</h3>
            <p>{quest.description}</p>
            <p>REWARD: {quest.rewardExp} EXP</p>
            <p>STATUS: {(status ?? 'LOCKED').toUpperCase()}</p>

            {status === 'available' && (
              <GameButton
                fullWidth
                onClick={() => onActivate(quest.id)}
              >
                ACCEPT QUEST
              </GameButton>
            )}

            {status === 'active' && (
              <GameButton
                fullWidth
                onClick={() => onStartInvestigation(quest.id)}
              >
                CONTINUE INVESTIGATION
              </GameButton>
            )}

            {status === 'completed' && (
              <>
                <p className="success-message">QUEST COMPLETED · REWARD READY</p>
                <GameButton
                  fullWidth
                  onClick={() => onClaimReward(quest.id)}
                >
                  CLAIM REWARD
                </GameButton>
              </>
            )}

            {status === 'claimed' && (
              <p className="success-message">REWARD CLAIMED</p>
            )}
          </GlassPanel>
        )
      })}

      {feedback && (
        <p className="success-message" role="status">{feedback}</p>
      )}

      <GameButton fullWidth variant="ghost" onClick={onBack}>
        BACK TO DASHBOARD
      </GameButton>
    </section>
  )
}

export default QuestJournalScreen
