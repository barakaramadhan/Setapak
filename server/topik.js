// Saringan untuk topik yang jelas di luar perjalanan. Sisanya ditangani instruksi AI.
const LUAR_TOPIK = [
  /\b(hukum(nya)?|fatwa|dalil|rukun|tata cara|niat|bacaan)\b.*\b(sh?[ao]lat|puasa|zakat|wudh?u|nikah|riba|doa)\b/i,
  /\b(sh?[ao]lat|puasa|zakat|wudh?u)\b.*\b(wajib|sunn?ah|haram|halal|makruh)\b/i,
  /\b(kerjakan|jawab(kan)?|bantu(in)?)\b.*\b(pr|tugas sekolah|soal (matematika|fisika|kimia))\b/i,
  /\b(buat(kan|in)?|tulis(kan)?|perbaiki)\b.*\b(kode|coding|program|script)\b/i,
];

const PERJALANAN =
  /\b(trip|wisata|liburan|jalan-jalan|perjalanan|itinerary|hotel|penginapan|tiket|destinasi)\b/i;

export const PESAN_LUAR_TOPIK =
  "Maaf, aku cuma bisa bantu soal perjalanan dan wisata. Mau cari destinasi atau susun rencana trip?";

export const diLuarTopik = (teks) =>
  !PERJALANAN.test(teks) && LUAR_TOPIK.some((pola) => pola.test(teks));
