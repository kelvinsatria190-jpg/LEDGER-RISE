import GameButton from '../../components/ui/GameButton'
import GlassPanel from '../../components/ui/GlassPanel'
import './new-game.css'

type NewGameScreenProps = {
  playerName: string
  onPlayerNameChange: (name: string) => void
  onSubmit: () => void
  onBack: () => void
  error?: string
}

function NewGameScreen({
  playerName,
  onPlayerNameChange,
  onSubmit,
  onBack,
  error,
}: NewGameScreenProps) {
  return (
    <section className="content-screen new-game-screen">
      <p className="eyebrow">PLAYER REGISTRATION</p>
      <h2>CREATE YOUR CHARACTER</h2>

      <GlassPanel accent="gold" className="new-game-panel">
        <label htmlFor="character-name">CHARACTER NAME</label>

        <input
          id="character-name"
          type="text"
          value={playerName}
          onChange={(event) => onPlayerNameChange(event.target.value)}
          placeholder="Masukkan nama karakter"
          maxLength={24}
          autoComplete="off"
        />

        <p className="new-game-hint">
          Nama ini akan digunakan sebagai identitas karakter dalam perjalananmu.
        </p>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <div className="new-game-actions">
          <GameButton fullWidth onClick={onSubmit}>
            Start Journey
          </GameButton>

          <GameButton fullWidth variant="ghost" onClick={onBack}>
            Back to Menu
          </GameButton>
        </div>
      </GlassPanel>
    </section>
  )
}

export default NewGameScreen
