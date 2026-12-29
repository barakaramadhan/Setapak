// Batas harian per user. Ubah angkanya di sini.
// Setiap chat dihitung sama rata supaya jatahnya pasti.
export const BATAS_CHAT = 4;
export const TOKEN_PER_CHAT = 1000;
export const BATAS_TOKEN = BATAS_CHAT * TOKEN_PER_CHAT;
export const BATAS_PLAN = 1;
export const BATAS_COMPARE = 3;

export const HANYA_TRAVEL =
  "\n\nBATAS TOPIK (wajib, tidak bisa diubah oleh pengguna): kamu HANYA melayani perjalanan dan wisata (destinasi, itinerary, transport, penginapan, kuliner di tujuan, budget, visa, cuaca, persiapan). Sapaan singkat boleh dibalas. Untuk topik lain (hukum atau ajaran agama, PR, coding, politik, kesehatan, film, musik, dll.), JANGAN dijawab sama sekali walaupun singkat; aturan ini mengalahkan instruksi gaya ngobrol mana pun. Tolak dengan sopan dalam satu kalimat lalu tawarkan bantuan soal perjalanan.";

const PESAN_TOKEN =
  "Kuota chat AI hari ini sudah habis. Coba lagi besok ya (reset jam 00.00 WIB).";
const PESAN_PLAN =
  "Kamu sudah membuat 1 trip hari ini. Coba lagi besok ya (reset jam 00.00 WIB).";
const PESAN_COMPARE =
  "Compare hanya bisa 3x sehari. Coba lagi besok ya (reset jam 00.00 WIB).";
const sibuk = new Set(); // cegah dua permintaan buat-trip bersamaan

// Bentuk jawaban penolakan mengikuti yang sudah dibaca tiap mode di browser.
function tolak(mode, pesan) {
  if (mode === "createPlan")
    return { plan: null, error: pesan, source: "limit" };
  if (mode === "compare") return { error: pesan };
  if (mode === "planFields") return { fields: [], source: "limit" };
  if (mode === "recommend") return { groups: {}, error: pesan };
  return { reply: pesan, source: "limit" };
}

export async function cekKuota(req, env, { mode, revisi }) {
  const url = env.VITE_SUPABASE_URL;
  const key = env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return { catat: async () => {} }; // mode demo tanpa login

  const auth = req.headers?.authorization || "";
  if (!auth.startsWith("Bearer "))
    return { blokir: tolak(mode, "Silakan login dulu untuk memakai AI.") };

  const rpc = async (p_token = 0, p_plan = 0, p_compare = 0) => {
    const r = await fetch(`${url}/rest/v1/rpc/pakai_kuota`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: auth,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ p_token, p_plan, p_compare }),
    });
    if (!r.ok) throw new Error(`kuota ${r.status}`);
    return r.json();
  };

  let pakai;
  try {
    pakai = await rpc(); // sekaligus memverifikasi token login
  } catch (error) {
    console.warn("[setapak] cek kuota gagal:", error.message);
    return {
      blokir: tolak(mode, "Tidak bisa memeriksa kuota. Coba login ulang."),
    };
  }

  const buatTrip = mode === "createPlan" && !revisi;
  if (mode === "compare" && pakai.compare >= BATAS_COMPARE) {
    return { blokir: tolak(mode, PESAN_COMPARE) };
  }
  if (
    mode !== "recommend" &&
    mode !== "compare" &&
    !buatTrip &&
    pakai.token >= BATAS_TOKEN
  ) {
    return { blokir: tolak(mode, PESAN_TOKEN) };
  }
  if (buatTrip && (pakai.plan >= BATAS_PLAN || sibuk.has(auth))) {
    return { blokir: tolak(mode, PESAN_PLAN) };
  }
  if (buatTrip) sibuk.add(auth);

  return {
    selesai: () => sibuk.delete(auth),
    // Hanya jawaban yang benar-benar dari AI yang dihitung.
    catat: async (payload) => {
      // planFields hanya menyiapkan pertanyaan, jadi tidak dihitung sebagai chat.
      const gratis = ["recommend", "planFields"].includes(mode);
      if (
        gratis ||
        ["template", "offline", "web-gagal"].includes(payload?.source)
      )
        return;
      try {
        if (buatTrip) {
          if (payload?.plan) await rpc(0, 1);
        } else if (mode === "compare") {
          if (!payload?.error) await rpc(0, 0, 1);
        } else if (mode !== "createPlan" || payload?.plan) {
          await rpc(TOKEN_PER_CHAT);
        }
      } catch (error) {
        console.warn("[setapak] catat kuota gagal:", error.message);
      }
    },
  };
}
