import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputAll from "../../../components/ui/InputAll";
import TripDisclaimer from "../../../components/ui/TripDisclaimer";
import { askCompare } from "../../../api/chat";

// "3 juta", "3jt", "500rb", "3.000.000" -> angka Rupiah
function bacaBudget(teks) {
  const t = String(teks)
    .toLowerCase()
    .replace(/rp|idr|\s/g, "");
  const satuan = /(juta|jt|m)$/.test(t) ? 1e6 : /(ribu|rb|k)$/.test(t) ? 1e3 : 1;
  const angka = t.replace(/[a-z]+$/, "");
  const nilai = satuan === 1 ? Number(angka.replace(/[.,]/g, "")) : Number(angka.replace(",", "."));
  return Number.isFinite(nilai) ? Math.round(nilai * satuan) : 0;
}

const rupiah = (n) => `Rp${Math.round(n).toLocaleString("id-ID")}`;

const kelasInput =
  "h-11.5 w-full rounded-xl border border-grey-label/70 bg-white px-4 text-sm text-grey-light placeholder:text-grey-label";

const kolom = [
  { key: "a", label: "Destination A", placeholder: "Search city or place", lebar: "sm:col-span-3" },
  { key: "b", label: "Destination B", placeholder: "Search city or place", lebar: "sm:col-span-3" },
  { key: "budget", label: "Budget", placeholder: "3 juta", lebar: "sm:col-span-2" },
  { key: "travelers", label: "Travelers", placeholder: "1", lebar: "sm:col-span-2", angka: true },
  { key: "days", label: "Day", placeholder: "3", lebar: "sm:col-span-2", angka: true },
];

function Compare({ homeCity }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ a: "", b: "", budget: "", travelers: "", days: "" });
  const [hasil, setHasil] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const kirim = async (event) => {
    event.preventDefault();
    if (busy) return;
    if (!form.a.trim() || !form.b.trim()) {
      setError("Isi Destination A dan Destination B dulu.");
      return;
    }
    setBusy(true);
    setError("");
    const budget = bacaBudget(form.budget);
    const data = await askCompare({ ...form, budget, origin: homeCity || "" });
    setBusy(false);
    if (data.error) {
      setError(data.error);
      return;
    }
    setHasil({ ...data, budget, travelers: form.travelers || 1, days: form.days || 3 });
  };

  const rencanakan = (kota) =>
    navigate("/chats", {
      state: {
        mode: "plan",
        prompt: `Buatkan rencana ${hasil.days} hari ke ${kota} untuk ${hasil.travelers} orang${
          hasil.budget ? ` dengan budget ${rupiah(hasil.budget)}` : ""
        }${homeCity ? `, berangkat dari ${homeCity}` : ""}`,
      },
    });

  return (
    <div className="px-5 pt-6 sm:px-10">
      <h2 className="font-clash text-3xl font-semibold text-grey-light">Compare</h2>
      <p className="max-w-115 text-base text-grey-light/80">
        Torn between two places? Put them head to head and let the data decide.
      </p>

      <form
        onSubmit={kirim}
        className="mt-6 grid grid-cols-1 gap-4 rounded-3xl border border-grey-label/60 bg-white p-5 sm:grid-cols-6 sm:px-8 sm:py-6"
      >
        {kolom.map((k) => (
          <label key={k.key} className={`min-w-0 ${k.lebar}`}>
            <span className="mb-2 block text-base font-semibold text-grey-light">{k.label}</span>
            <InputAll
              type={k.angka ? "number" : "text"}
              min={k.angka ? 1 : undefined}
              maxLength={60}
              value={form[k.key]}
              onChange={(e) => setForm((f) => ({ ...f, [k.key]: e.target.value }))}
              placeholder={k.placeholder}
              className={kelasInput}
            />
          </label>
        ))}
        <button
          type="submit"
          disabled={busy}
          className="h-11.5 rounded-full bg-grey-light px-8 font-medium text-bright-white disabled:opacity-60 sm:col-span-6 sm:justify-self-end"
        >
          {busy ? "Membandingkan..." : "Compare"}
        </button>
      </form>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          {error}
        </p>
      )}

      {!hasil && !error && (
        <p className="py-10 text-center text-base text-grey-light/70">
          {busy ? "AI sedang menghitung biaya kedua tujuan..." : "Your comparison will appear here"}
        </p>
      )}

      {hasil && (
        <div className="mt-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {hasil.options.map((item) => {
              const selisih = hasil.budget - item.total;
              return (
                <div
                  key={item.city}
                  className="overflow-hidden rounded-2xl border border-grey-label/50 bg-white"
                >
                  <div className="relative flex h-28 items-center justify-center bg-[#29241F]">
                    {item.image && (
                      <img
                        src={item.image}
                        alt=""
                        onError={(e) => (e.currentTarget.style.display = "none")}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    )}
                    <div className="absolute inset-0 bg-black/40" />
                    <h3 className="relative px-3 text-center font-clash text-3xl font-semibold text-white">
                      {item.city}
                    </h3>
                  </div>
                  <div className="px-5 py-4">
                    <div className="flex flex-wrap justify-between gap-2">
                      <p className="text-sm text-grey-light/70">Estimated total</p>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-grey-light">{rupiah(item.total)}</p>
                        {hasil.budget > 0 && (
                          <p
                            className={`text-xs font-bold ${selisih < 0 ? "text-red-600" : "text-green-600"}`}
                          >
                            {rupiah(Math.abs(selisih))} {selisih < 0 ? "over" : "under"} your budget
                          </p>
                        )}
                      </div>
                    </div>
                    {[
                      ["HAS", item.has, "fi-br-check"],
                      ["DOESN'T HAVE", item.notHave, "fi-br-cross-small"],
                    ].map(([judul, daftar, ikon]) => (
                      <div key={judul}>
                        <p className="mb-2 mt-3 text-xs font-bold text-grey-light/60">{judul}</p>
                        <div className="flex flex-wrap gap-2">
                          {daftar.map((teks) => (
                            <span
                              key={teks}
                              className={`flex items-center gap-2 rounded-full ${judul === "HAS" ? "bg-[#FBF3E3] text-neutral-800" : "bg-[#F1F1F3] text-neutral-600"} px-3 py-2 text-sm font-semibold`}
                            >
                              <i className={`fi ${ikon} text-xs leading-none`} />
                              {teks}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#EAF2FC] p-4 text-neutral-900">
            <p className="text-sm">
              <b className="mr-1">Setapak&apos;s pick: {hasil.pick}.</b>
              {hasil.reason}
            </p>
            <div className="flex flex-wrap gap-2">
              {hasil.options.map((item) => (
                <button
                  key={item.city}
                  type="button"
                  onClick={() => rencanakan(item.city)}
                  className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white"
                >
                  Plan to {item.city}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-3 text-xs text-grey-light/60">
            Perkiraan AI,{" "}
            {hasil.withTransport
              ? `termasuk transport dari ${homeCity}.`
              : "belum termasuk transport antarkota."}
          </p>
          <TripDisclaimer />
        </div>
      )}
    </div>
  );
}

export default Compare;
