import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BATAS_TOKEN, BATAS_PLAN, BATAS_COMPARE } from "../../../server/kuota.js";

const angka = (n) => n.toLocaleString("id-ID");

const limit = [
  {
    nama: "Chat AI",
    nilai: `${angka(BATAS_TOKEN)} token`,
    ket: "Kira-kira 30–50 pesan. Pertanyaanmu dan jawaban AI sama-sama dihitung, jadi obrolan panjang lebih cepat habis.",
  },
  {
    nama: "Buat trip baru",
    nilai: `${BATAS_PLAN} trip`,
    ket: "Hanya dihitung kalau rencananya berhasil dibuat. Revisi rencana memakai kuota chat.",
  },
  {
    nama: "Compare",
    nilai: `${BATAS_COMPARE} kali`,
    ket: "Hanya dihitung kalau perbandingannya berhasil.",
  },
];

function About() {
  const navigate = useNavigate();
  // Kalau halaman ini dibuka langsung (tanpa riwayat), arahkan ke beranda.
  const kembali = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate("/"));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen font-jakarta text-grey-light">
      <div className="mx-auto max-w-3xl px-5 pb-20 pt-6">
        <button
          type="button"
          onClick={kembali}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-grey-label/50 px-4 py-2 text-sm font-semibold hover:bg-grey-label/15"
        >
          <span aria-hidden="true">←</span> Kembali
        </button>

        <h1 className="font-clash text-5xl font-bold text-dark-brown-new max-sm:text-4xl">
          Tentang SETAPAK
        </h1>
        <p className="mt-4 text-lg leading-relaxed">
          SETAPAK membantu kamu menyusun rencana perjalanan lewat chat, lengkap dengan rekomendasi
          tempat, perkiraan biaya, dan perbandingan kota.
        </p>

        <h2 id="limit" className="mt-12 font-clash text-2xl font-bold text-dark-brown-new">
          Batas pemakaian harian
        </h2>
        <p className="mt-2 leading-relaxed">
          Setiap akun punya jatah harian supaya layanan bisa dipakai bersama. Jatah direset setiap
          pukul <strong>00.00 WIB</strong>.
        </p>
        <ul className="mt-4 divide-y divide-grey-label/30 rounded-2xl border border-grey-label/30 bg-white">
          {limit.map((item) => (
            <li key={item.nama} className="p-4">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-bold">{item.nama}</p>
                <p className="shrink-0 font-clash text-xl font-bold text-dark-brown-new">
                  {item.nilai} / hari
                </p>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-grey-light/70">{item.ket}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm leading-relaxed text-grey-light/70">
          Rekomendasi tempat tidak mengurangi kuota. Selain batas di atas, layanan AI yang kami
          pakai kadang sibuk. Kalau jawaban gagal, coba lagi beberapa menit kemudian.
        </p>

        <h2 className="mt-12 font-clash text-2xl font-bold text-dark-brown-new">Catatan</h2>
        <p className="mt-3 leading-relaxed">
          Harga, jam buka, dan aturan perjalanan dari AI bisa keliru atau sudah berubah. Cek lagi ke
          sumber resmi sebelum berangkat. Pertanyaan bisa dikirim ke{" "}
          <a href="mailto:setapakinfo@gmail.com" className="font-semibold underline">
            setapakinfo@gmail.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}

export default About;
