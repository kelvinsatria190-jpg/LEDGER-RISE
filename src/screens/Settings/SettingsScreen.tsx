import type { GameSave } from '../../types/game'

type SettingsScreenProps = {
  game: GameSave | null
  onSoundToggle: () => void
  onBack: () => void
}

function SettingsScreen({
  game,
  onSoundToggle,
  onBack,
}: SettingsScreenProps) {
  return (
    <section className="content-screen">
      <p className="eyebrow">GAME CONFIGURATION</p>
      <h2>SETTINGS</h2>

      {game ? (
        <button onClick={onSoundToggle}>
          SOUND: {game.settings.soundEnabled ? 'ON' : 'OFF'}
        </button>
      ) : (
        <p>Mulai permainan untuk menyimpan pengaturan.</p>
      )}

      <button onClick={onBack}>BACK TO MENU</button>
    </section>
  )
}

export default SettingsScreen
