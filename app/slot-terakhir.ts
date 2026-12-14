// MODE SEMENTARA: "Slot Interview Terakhir".
// Ubah AKTIF ke false untuk mengembalikan halaman ke tampilan semula (kalender koordinator).
export const slotTerakhir = {
  AKTIF: false,
  program: 'Program Layanan Makanan OUR BLOOMING ACADEMY',
  instagram: 'https://www.instagram.com/',
}

// Urut berdasarkan tanggal.
export const slotList = [
  { tanggal: 'SELASA, 1 Desember 2026', jam: '09:00 WIB', meet: 'meet.google.com/smo-todb-nzb' },
  { tanggal: 'RABU, 2 Desember 2026', jam: '11:00 WIB', meet: 'meet.google.com/fiw-wzqv-mbo' },
  { tanggal: 'KAMIS, 3 Desember 2026', jam: '13:00 WIB', meet: 'meet.google.com/whx-pmjw-yvo' },
]

const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSeybsTGAtH7uaEjDUR22NsxWbcau7TYRv3GcG2fRjPq_yzGgA/viewform'

// Link absen per slot: kolom Tanggal, Jam, dan Tautan Meet terisi otomatis.
export function absenUrl(s: { tanggal: string; jam: string; meet: string }) {
  return (
    FORM +
    '?usp=pp_url' +
    `&entry.1812624385=${encodeURIComponent(s.tanggal)}` +
    `&entry.169046559=${encodeURIComponent(s.jam)}` +
    `&entry.553226484=${encodeURIComponent('https://' + s.meet)}`
  )
}
