import GameButton from '../../components/ui/GameButton'
import GlassPanel from '../../components/ui/GlassPanel'
import './main-menu.css'

type MainMenuProps = {
  hasSave: boolean
  onNewGame: () => void
  onContinue: () => void
  onSettings: () => void
  error?: string
}

function MainMenu({
  hasSave,
  onNewGame,
  onContinue,
  onSettings,
  error,
}: MainMenuProps) {
  return (
    <section className="main-menu">
      <div className="main-menu__background-grid" />
      <div className="main-menu__glow main-menu__glow--gold" />
      <div className="main-menu__glow main-menu__glow--blue" />

      <section className="main-menu__content">
        <div className="main-menu__eyebrow">
          <span className="main-menu__eyebrow-line" />
          AURELIA CITY · FINANCIAL RPG
          <span className="main-menu__eyebrow-line" />
        </div>

        <div className="main-menu__brand">
          <span className="main-menu__brand-mark">L</span>
          <h1>LEDGER</h1>
          <p>RISE OF THE FINANCIAL MIND</p>
        </div>

        <div className="main-menu__divider">
          <span />
          <span className="main-menu__divider-diamond">◆</span>
          <span />
        </div>

        <GlassPanel accent="gold" className="main-menu__panel">
          <div className="main-menu__panel-heading">
            <span>MAIN TERMINAL</span>
            <span className="main-menu__status">
              <i />
              SYSTEM ONLINE
            </span>
          </div>

          <div className="main-menu__actions">
            {hasSave && (
              <GameButton fullWidth onClick={onContinue}>
                Continue Journey
              </GameButton>
            )}

            <GameButton
              fullWidth
              variant={hasSave ? 'secondary' : 'primary'}
              onClick={onNewGame}
            >
              {hasSave ? 'New Game' : 'Begin Journey'}
            </GameButton>

            <GameButton
              fullWidth
              variant="ghost"
              onClick={onSettings}
            >
              Settings
            </GameButton>
          </div>

          {error && (
            <p className="main-menu__error" role="alert">
              {error}
            </p>
          )}
        </GlassPanel>

        <footer className="main-menu__footer">
          <span>AN ADVENTURE THROUGH THE WORLD OF FINANCE</span>
          <span>LEDGER PROJECT · FOUNDATION BUILD</span>
        </footer>
      </section>
    </section>
  )
}

export default MainMenu
