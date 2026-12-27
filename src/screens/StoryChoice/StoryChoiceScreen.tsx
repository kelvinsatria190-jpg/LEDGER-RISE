import GameButton from '../../components/ui/GameButton'
import GlassPanel from '../../components/ui/GlassPanel'
import type { StoryScene } from '../../features/story/types'

type StoryChoiceScreenProps = {
  scene: StoryScene
  selectedChoiceId: string | null
  feedback: string
  onChoose: (choiceId: string) => void
  onContinue: () => void
}

function StoryChoiceScreen({
  scene,
  selectedChoiceId,
  feedback,
  onChoose,
  onContinue,
}: StoryChoiceScreenProps) {
  const completed = selectedChoiceId !== null

  return (
    <section className="content-screen">
      <p className="eyebrow">CHAPTER 01 · STORY DECISION</p>
      <h2>{scene.title}</h2>

      <GlassPanel accent="gold">
        <p className="eyebrow">ADRIAN · AURELIUS GROUP</p>
        <p>
          "Menurutmu, mengapa setiap transaksi perusahaan harus dicatat
          dengan benar dan dapat dipertanggungjawabkan?"
        </p>

        <div className="story-choice-list">
          {scene.choices.map((choice) => (
            <GameButton
              key={choice.id}
              fullWidth
              variant={selectedChoiceId === choice.id ? 'primary' : 'secondary'}
              disabled={completed}
              onClick={() => onChoose(choice.id)}
            >
              {choice.text}
            </GameButton>
          ))}
        </div>

        {feedback && (
          <p className="success-message" role="status">
            {feedback}
          </p>
        )}

        {completed && (
          <GameButton fullWidth onClick={onContinue}>
            CONTINUE TO DASHBOARD
          </GameButton>
        )}
      </GlassPanel>
    </section>
  )
}

export default StoryChoiceScreen
