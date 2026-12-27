export interface InvestigationDocument {
  id: string
  title: string
  description: string
  available: boolean
}

export interface InvestigationOption {
  id: string
  text: string
}

export interface InvestigationCase {
  id: string
  title: string
  briefing: string
  transaction: {
    date: string
    description: string
    amount: number
    paymentMethod: string
  }
  documents: InvestigationDocument[]
  documentQuestion: string
  documentOptions: InvestigationOption[]
  reasonQuestion: string
  reasonOptions: InvestigationOption[]
  correctDocumentId: string
  correctReasonId: string
}

export interface InvestigationAnswer {
  documentId: string
  reasonId: string
}

export interface InvestigationResult {
  correct: boolean
  documentCorrect: boolean
  reasonCorrect: boolean
  feedback: string
}
