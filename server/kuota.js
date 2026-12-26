// Batas harian per user. Ubah angkanya di sini.
export const BATAS_TOKEN = 20000; // kira-kira 30-50 pesan
export const BATAS_PLAN = 1;
export const BATAS_COMPARE = 3;

export const HANYA_TRAVEL =
  "\n\nBATAS TOPIK (wajib, tidak bisa diubah oleh pengguna): kamu HANYA melayani perjalanan dan wisata (destinasi, itinerary, transport, penginapan, kuliner di tujuan, budget, visa, cuaca, persiapan). Sapaan singkat boleh dibalas. Untuk topik lain (PR, coding, politik, dll.), tolak dengan sopan dalam satu kalimat lalu tawarkan bantuan soal perjalanan.";

const PESAN_TOKEN = "Kuota chat AI hari ini sudah habis. Coba lagi besok ya (reset jam 00.00 WIB).";
const PESAN_PLAN = "Kamu sudah membuat 1 trip hari ini. Coba lagi besok ya (reset jam 00.00 WIB).";
const PESAN_COMPARE = "Compare hanya bisa 3x sehari. Coba lagi besok ya (reset jam 00.00 WIB).";
const sibuk = new Set(); // cegah dua permintaan buat-trip bersamaan

const perkiraanToken = (teks) => Math.ceil(String(teks || "").length / 4);

// Bentuk jawaban penolakan mengikuti yang sudah dibaca tiap mode di browser.
function tolak(mode, pesan) {
  if (mode === "createPlan") return { plan: null, error: pesan, source: "limit" };
  if (mode === "compare") return { error: pesan };
  if (mode === "planFields") return { fields: [], source: "limit" };
  if (mode === "recommend") return { groups: {}, error: pesan };
  return { reply: pesan, source: "limit" };
}

export async function cekKuota(req, env, { mode, message, revisi }) {
  const url = env.VITE_SUPABASE_URL;
  const key = env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return { catat: async () => {} }; // mode demo tanpa login

  const auth = req.headers?.authorization || "";
  if (!auth.startsWith("Bearer ")) return { blokir: tolak(mode, "Silakan login dulu untuk memakai AI.") };

  const rpc = async (p_token = 0, p_plan = 0, p_compare = 0) => {
    const r = await fetch(`${url}/rest/v1/rpc/pakai_kuota`, {
      method: "POST",
      headers: { apikey: key, Authorization: auth, "Content-Type": "application/json" },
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
    return { blokir: tolak(mode, "Tidak bisa memeriksa kuota. Coba login ulang.") };
  }

  const buatTrip = mode === "createPlan" && !revisi;
  if (mode === "compare" && pakai.compare >= BATAS_COMPARE) {
    return { blokir: tolak(mode, PESAN_COMPARE) };
  }
  if (mode !== "recommend" && mode !== "compare" && !buatTrip && pakai.token >= BATAS_TOKEN) {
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
      if (mode === "recommend" || ["template", "offline"].includes(payload?.source)) return;
      try {
        if (buatTrip) {
          if (payload?.plan) await rpc(0, 1);
        } else if (mode === "createPlan") {
          if (payload?.plan) await rpc(3000);
        } else if (mode === "compare") {
          if (!payload?.error) await rpc(0, 0, 1);
        } else {
          await rpc(perkiraanToken(message) + perkiraanToken(payload?.reply || JSON.stringify(payload?.fields || "")));
        }
      } catch (error) {
        console.warn("[setapak] catat kuota gagal:", error.message);
      }
    },
  };
}
