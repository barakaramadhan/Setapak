export const DISCLAIMER_TEKS =
  "Harap dicek di situs resmi (jam buka, harga tiket, jadwal, dan ketersediaan) sebelum berangkat. AI dapat melakukan kesalahan.";

export default function TripDisclaimer({ className = "" }) {
  return (
    <p
      role="note"
      className={`flex items-start gap-2 rounded-2xl border border-arctic-blue/40 bg-arctic-blue/10 px-4 py-3 font-jakarta text-xs font-medium text-grey-light/80 ${className}`}
    >
      <i className="fi fi-rr-info mt-0.5 text-sm leading-none text-steel-blue"></i>
      <span>{DISCLAIMER_TEKS}</span>
    </p>
  );
}
