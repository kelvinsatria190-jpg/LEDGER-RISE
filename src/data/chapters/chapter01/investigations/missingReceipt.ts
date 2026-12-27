import type { InvestigationCase } from '../../../../features/investigation/types'

export const missingReceiptCase: InvestigationCase = {
  id: 'chapter01-missing-receipt-case',
  title: 'THE MISSING RECEIPT',

  briefing:
    'Adrian menemukan transaksi pembelian perlengkapan kantor yang belum memiliki dokumentasi lengkap. Periksa berkas yang tersedia dan tentukan bukti yang masih diperlukan.',

  transaction: {
    date: '2026-12-18',
    description: 'Pembelian perlengkapan kantor',
    amount: 2500000,
    paymentMethod: 'Transfer bank',
  },

  documents: [
    {
      id: 'purchase-order',
      title: 'Purchase Order',
      description:
        'Dokumen pemesanan perlengkapan kantor senilai Rp2.500.000.',
      available: true,
    },
    {
      id: 'supplier-invoice',
      title: 'Supplier Invoice',
      description:
        'Tagihan pemasok yang mencantumkan barang dan nilai transaksi Rp2.500.000.',
      available: true,
    },
    {
      id: 'bank-transfer',
      title: 'Bank Transfer Proof',
      description:
        'Bukti transfer bank sebesar Rp2.500.000 kepada pemasok.',
      available: true,
    },
    {
      id: 'goods-receipt',
      title: 'Goods Receipt',
      description:
        'Dokumen penerimaan yang mencatat bahwa barang telah diterima perusahaan.',
      available: false,
    },
  ],

  documentQuestion:
    'Dokumen apa yang belum tersedia dan perlu ditelusuri?',

  documentOptions: [
    {
      id: 'purchase-order',
      text: 'Purchase Order',
    },
    {
      id: 'supplier-invoice',
      text: 'Supplier Invoice',
    },
    {
      id: 'bank-transfer',
      text: 'Bank Transfer Proof',
    },
    {
      id: 'goods-receipt',
      text: 'Goods Receipt',
    },
  ],

  reasonQuestion:
    'Mengapa dokumen tersebut penting dalam verifikasi transaksi?',

  reasonOptions: [
    {
      id: 'payment-proof',
      text: 'Untuk membuktikan bahwa pembayaran telah dilakukan.',
    },
    {
      id: 'goods-verification',
      text: 'Untuk membuktikan bahwa barang benar-benar telah diterima perusahaan.',
    },
    {
      id: 'order-authorization',
      text: 'Untuk membuktikan bahwa pemesanan telah disetujui.',
    },
    {
      id: 'price-calculation',
      text: 'Untuk menghitung harga jual perlengkapan kantor.',
    },
  ],

  correctDocumentId: 'goods-receipt',
  correctReasonId: 'goods-verification',
}
