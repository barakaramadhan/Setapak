import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import InputAll from "../../components/ui/InputAll";
import { useAuth } from "../../store/useAuth";

const input = "w-full rounded-2xl border-grey-label";
const tombol = "rounded-full bg-arctic-blue py-3 font-medium text-white disabled:opacity-60";

// Tanpa sesi: minta link lewat email. Dengan sesi (dari link): isi password baru.
export default function ResetPassword() {
  const { user, loading, resetPassword, updatePassword, signOut } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [ulang, setUlang] = useState("");
  const [pesan, setPesan] = useState("");
  const [busy, setBusy] = useState(false);

  const kirim = async (event) => {
    event.preventDefault();
    if (busy) return;
    if (user && password !== ulang) return setPesan("Konfirmasi password tidak sama.");
    setBusy(true);
    setPesan("");
    const { error } = user ? await updatePassword(password) : await resetPassword(email);
    setBusy(false);
    if (error) return setPesan(error);
    if (!user)
      return setPesan(
        "Kalau email itu terdaftar, link reset sudah dikirim. Cek inbox atau folder spam.",
      );
    await signOut();
    navigate("/sign-in", { replace: true });
  };

  if (loading) return null;

  return (
    <div className="flex min-h-screen items-center justify-center bg-bright-white p-5 font-jakarta">
      <form onSubmit={kirim} className="flex w-full max-w-100 flex-col gap-4 text-grey-light">
        <h1 className="text-center text-3xl font-bold">
          {user ? "Password baru" : "Lupa password"}
        </h1>
        {user ? (
          <>
            <InputAll
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              placeholder="Password baru"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={input}
            />
            <InputAll
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              placeholder="Ulangi password"
              value={ulang}
              onChange={(e) => setUlang(e.target.value)}
              className={input}
            />
          </>
        ) : (
          <InputAll
            type="email"
            required
            autoComplete="email"
            placeholder="Email akunmu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={input}
          />
        )}
        <button type="submit" disabled={busy} className={tombol}>
          {busy ? "Sebentar..." : user ? "Simpan password" : "Kirim link reset"}
        </button>
        {pesan && (
          <p role="alert" className="text-center text-sm">
            {pesan}
          </p>
        )}
        <Link to={user ? "/dashboard" : "/sign-in"} className="text-center text-sm text-steel-blue">
          Kembali
        </Link>
      </form>
    </div>
  );
}
