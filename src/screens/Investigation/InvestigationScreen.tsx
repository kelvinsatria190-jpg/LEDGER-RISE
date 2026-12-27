import { useState } from 'react'
import GameButton from '../../components/ui/GameButton'
import GlassPanel from '../../components/ui/GlassPanel'
import type { InvestigationCase } from '../../features/investigation/types'

type InvestigationScreenProps = {
  investigation: InvestigationCase
  feedback: string
  completed: boolean
  onSubmit: (documentId: string, reasonId: string) => void
  onBack: () => void
}

function InvestigationScreen({
  investigation,
  feedback,
  completed,
  onSubmit,
  onBack,
}: InvestigationScreenProps) {
  const [selectedDocumentId, setSelectedDocumentId] = useState('')
  const [selectedReasonId, setSelectedReasonId] = useState('')

  const formattedAmount = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(investigation.transaction.amount)

  function submitInvestigation() {
    if (!selectedDocumentId || !selectedReasonId || completed) return
    onSubmit(selectedDocumentId, selectedReasonId)
  }

  return (
    <section className="content-screen investigation-screen">
      <p className="eyebrow">AURELIUS GROUP · INTERNAL AUDIT</p>
      <h2>INVESTIGATION ROOM</h2>

      <GlassPanel accent="gold">
        <p className="eyebrow">ACTIVE CASE</p>
        <h3>{investigation.title}</h3>
        <p>{investigation.briefing}</p>
      </GlassPanel>

      <GlassPanel accent="blue">
        <p className="eyebrow">TRANSACTION RECORD</p>
        <div className="investigation-record">
          <div>
            <span>DATE</span>
            <strong>{investigation.transaction.date}</strong>
          </div>
          <div>
            <span>DESCRIPTION</span>
            <strong>{investigation.transaction.description}</strong>
          </div>
          <div>
            <span>AMOUNT</span>
            <strong>{formattedAmount}</strong>
          </div>
          <div>
            <span>PAYMENT METHOD</span>
            <strong>{investigation.transaction.paymentMethod}</strong>
          </div>
        </div>
      </GlassPanel>

      <div className="investigation-section">
        <p className="eyebrow">01 · DOCUMENT INSPECTION</p>
        <h3>Available Evidence</h3>
        <p>
          Periksa dokumen yang berhasil ditemukan dalam arsip perusahaan.
        </p>

        <div className="investigation-documents">
          {investigation.documents.map((document) => (
            <GlassPanel
              key={document.id}
              accent={document.available ? 'blue' : 'gold'}
            >
              <div className="investigation-document-heading">
                <strong>{document.title}</strong>
                <span
                  className={
                    document.available
                      ? 'investigation-status investigation-status--available'
                      : 'investigation-status investigation-status--missing'
                  }
                >
                  {document.available ? 'AVAILABLE' : 'NOT FOUND'}
                </span>
              </div>
              <p>{document.description}</p>
            </GlassPanel>
          ))}
        </div>
      </div>

      <div className="investigation-section">
        <p className="eyebrow">02 · EVIDENCE ANALYSIS</p>
        <h3>{investigation.documentQuestion}</h3>

        <div className="investigation-options">
          {investigation.documentOptions.map((option) => (
            <GameButton
              key={option.id}
              fullWidth
              variant={
                selectedDocumentId === option.id ? 'primary' : 'secondary'
              }
              disabled={completed}
              aria-pressed={selectedDocumentId === option.id}
              onClick={() => setSelectedDocumentId(option.id)}
            >
              {option.text}
            </GameButton>
          ))}
        </div>
      </div>

      <div className="investigation-section">
        <p className="eyebrow">03 · ACCOUNTING ANALYSIS</p>
        <h3>{investigation.reasonQuestion}</h3>

        <div className="investigation-options">
          {investigation.reasonOptions.map((option) => (
            <GameButton
              key={option.id}
              fullWidth
              variant={
                selectedReasonId === option.id ? 'primary' : 'secondary'
              }
              disabled={completed}
              aria-pressed={selectedReasonId === option.id}
              onClick={() => setSelectedReasonId(option.id)}
            >
              {option.text}
            </GameButton>
          ))}
        </div>
      </div>

      {feedback && (
        <GlassPanel accent={completed ? 'gold' : 'blue'}>
          <p className="eyebrow">INVESTIGATION REPORT</p>
          <p role="status">{feedback}</p>
        </GlassPanel>
      )}

      {!completed && (
        <GameButton
          fullWidth
          disabled={!selectedDocumentId || !selectedReasonId}
          onClick={submitInvestigation}
        >
          SUBMIT INVESTIGATION
        </GameButton>
      )}

      {completed && (
        <GlassPanel accent="gold">
          <h3>CASE SOLVED</h3>
          <p>Investigasi berhasil diselesaikan.</p>
        </GlassPanel>
      )}

      <GameButton fullWidth variant="ghost" onClick={onBack}>
        BACK TO QUEST JOURNAL
      </GameButton>
    </section>
  )
}

export default InvestigationScreen
