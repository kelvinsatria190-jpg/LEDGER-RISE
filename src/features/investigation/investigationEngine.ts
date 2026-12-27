import type {
  InvestigationAnswer,
  InvestigationCase,
  InvestigationResult,
} from './types'

export function evaluateInvestigation(
  investigation: InvestigationCase,
  answer: InvestigationAnswer,
): InvestigationResult {
  if (!investigation.id.trim()) {
    throw new Error('ID investigasi tidak valid.')
  }

  if (
    !investigation.documents.some(
      (document) => document.id === investigation.correctDocumentId,
    )
  ) {
    throw new Error('Dokumen jawaban tidak ditemukan dalam kasus.')
  }

  if (
    !investigation.reasonOptions.some(
      (option) => option.id === investigation.correctReasonId,
    )
  ) {
    throw new Error('Alasan jawaban tidak ditemukan dalam kasus.')
  }

  const documentCorrect =
    answer.documentId === investigation.correctDocumentId

  const reasonCorrect =
    answer.reasonId === investigation.correctReasonId

  const correct = documentCorrect && reasonCorrect

  let feedback: string

  if (correct) {
    feedback =
      'Investigasi berhasil. Goods Receipt diperlukan untuk membuktikan bahwa barang benar-benar telah diterima perusahaan.'
  } else if (documentCorrect) {
    feedback =
      'Dokumen yang kamu pilih sudah tepat, tetapi alasan verifikasinya belum tepat. Periksa kembali fungsi dokumen penerimaan barang.'
  } else if (reasonCorrect) {
    feedback =
      'Alasanmu sudah tepat, tetapi dokumen yang dipilih belum sesuai. Periksa kembali daftar dokumen yang tersedia.'
  } else {
    feedback =
      'Investigasi belum tepat. Periksa kembali dokumen yang tersedia dan tujuan setiap dokumen.'
  }

  return {
    correct,
    documentCorrect,
    reasonCorrect,
    feedback,
  }
}
