import type { Mission } from '../../data/chapters/chapter01'

type MissionScreenProps = {
  mission: Mission
  selectedAnswer: string
  feedback: string
  missionCompleted: boolean
  onAnswerChange: (answer: string) => void
  onSubmit: () => void
  onBack: () => void
}

function MissionScreen({
  mission,
  selectedAnswer,
  feedback,
  missionCompleted,
  onAnswerChange,
  onSubmit,
  onBack,
}: MissionScreenProps) {
  return (
    <section className="content-screen">
      <p className="eyebrow">CHAPTER 01 · THE FIRST LEDGER</p>
      <h2>{mission.title}</h2>

      <p>{mission.description}</p>

      <div className="mission-question">
        <h3>YOUR CHALLENGE</h3>
        <p>{mission.question}</p>

        <div className="answer-list">
          {mission.options.map((option) => (
            <label key={option} className="answer-option">
              <input
                type="radio"
                name="mission-answer"
                value={option}
                checked={selectedAnswer === option}
                disabled={missionCompleted}
                onChange={() => onAnswerChange(option)}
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
        <button onClick={onSubmit}>SUBMIT ANSWER</button>
      )}

      <button onClick={onBack}>BACK TO DASHBOARD</button>
    </section>
  )
}

export default MissionScreen
