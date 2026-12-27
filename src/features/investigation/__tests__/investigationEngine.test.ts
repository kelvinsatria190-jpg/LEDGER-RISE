import { describe, expect, it } from 'vitest'
import { missingReceiptCase } from '../../../data/chapters/chapter01/investigations/missingReceipt'
import { evaluateInvestigation } from '../investigationEngine'

describe('LEDGER Investigation Engine', () => {
  it('menerima identifikasi dokumen dan alasan yang benar', () => {
    const result = evaluateInvestigation(missingReceiptCase, {
      documentId: 'goods-receipt',
      reasonId: 'goods-verification',
    })

    expect(result.correct).toBe(true)
    expect(result.documentCorrect).toBe(true)
    expect(result.reasonCorrect).toBe(true)
  })

  it('menolak dokumen yang salah', () => {
    const result = evaluateInvestigation(missingReceiptCase, {
      documentId: 'supplier-invoice',
      reasonId: 'goods-verification',
    })

    expect(result.correct).toBe(false)
    expect(result.documentCorrect).toBe(false)
    expect(result.reasonCorrect).toBe(true)
  })

  it('menolak alasan yang salah', () => {
    const result = evaluateInvestigation(missingReceiptCase, {
      documentId: 'goods-receipt',
      reasonId: 'payment-proof',
    })

    expect(result.correct).toBe(false)
    expect(result.documentCorrect).toBe(true)
    expect(result.reasonCorrect).toBe(false)
  })

  it('menolak dokumen dan alasan yang sama-sama salah', () => {
    const result = evaluateInvestigation(missingReceiptCase, {
      documentId: 'purchase-order',
      reasonId: 'price-calculation',
    })

    expect(result.correct).toBe(false)
    expect(result.documentCorrect).toBe(false)
    expect(result.reasonCorrect).toBe(false)
  })

  it('menampilkan umpan balik yang informatif', () => {
    const result = evaluateInvestigation(missingReceiptCase, {
      documentId: 'goods-receipt',
      reasonId: 'goods-verification',
    })

    expect(result.feedback).toContain('Investigasi berhasil')
  })

  it('menolak konfigurasi dengan dokumen jawaban yang tidak tersedia', () => {
    const invalidCase = {
      ...missingReceiptCase,
      correctDocumentId: 'unknown-document',
    }

    expect(() =>
      evaluateInvestigation(invalidCase, {
        documentId: 'goods-receipt',
        reasonId: 'goods-verification',
      }),
    ).toThrow()
  })

  it('menolak konfigurasi dengan alasan jawaban yang tidak tersedia', () => {
    const invalidCase = {
      ...missingReceiptCase,
      correctReasonId: 'unknown-reason',
    }

    expect(() =>
      evaluateInvestigation(invalidCase, {
        documentId: 'goods-receipt',
        reasonId: 'goods-verification',
      }),
    ).toThrow()
  })
})
