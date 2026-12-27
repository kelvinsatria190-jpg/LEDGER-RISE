import GameButton from '../../components/ui/GameButton'
import GlassPanel from '../../components/ui/GlassPanel'

type DialogueScreenProps = {
  speaker: string
  text: string
  lineNumber: number
  totalLines: number
  onAdvance: () => void
}

function DialogueScreen({
  speaker,
  text,
  lineNumber,
  totalLines,
  onAdvance,
}: DialogueScreenProps) {
  return (
    <section className="content-screen">
      <p className="eyebrow">CHAPTER 01 · THE FIRST LEDGER</p>
      <h2>A QUESTION FROM ADRIAN</h2>

      <GlassPanel accent="gold">
        <p className="eyebrow">AURELIUS GROUP · TRAINING ROOM</p>

        <div className="dialogue-character">
          <span>CHARACTER</span>
          <h3>{speaker}</h3>
        </div>

        <p className="dialogue-text">{text}</p>

        <p className="eyebrow">
          DIALOGUE {lineNumber} / {totalLines}
        </p>

        <GameButton fullWidth onClick={onAdvance}>
          {lineNumber === totalLines ? 'CONTINUE TO STORY' : 'NEXT DIALOGUE'}
        </GameButton>
      </GlassPanel>
    </section>
  )
}

export default DialogueScreen
