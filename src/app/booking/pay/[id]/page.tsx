"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle, Loader2, QrCode, XCircle } from "lucide-react";
import { showToast } from "@/lib/toast";
import { rupiah, TipeBayar } from "@/lib/booking";

// Halaman pembayaran (dibuka di tab baru). SIMULASI: tidak ada uang yang berpindah.
export default function PaymentPage() {
  const { id } = useParams<{ id: string }>();
  const [tagihan, setTagihan] = useState<{ qr: string; jumlah: number; tipe: TipeBayar; batas: string | null; tempat: string } | null>(null);
  const [hasil, setHasil] = useState<null | "berhasil" | "invalid">(null);
  const [error, setError] = useState("");
  const [memproses, setMemproses] = useState(false);
  const [sekarang, setSekarang] = useState(() => Date.now());

  // Buat QR sesuai pilihan DP / lunas
  const muat = async () => {
    setError("");
    setHasil(null);
    try {
      const tipe = new URLSearchParams(window.location.search).get("tipe") === "LUNAS" ? "LUNAS" : "DP";
      const res = await fetch(`/api/booking/${id}/pay-dp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tipe_bayar: tipe }),
      });
      const data = await res.json();
      if (!data.success) return setError(data.message || "Gagal membuat QR.");
      const info = await (await fetch(`/api/booking/${id}`)).json();
      setTagihan({
        qr: data.qr,
        jumlah: data.jumlah_bayar,
        tipe: data.tipe_bayar,
        batas: info.booking?.batas_bayar ?? null,
        tempat: info.booking?.tempat?.nama_tempat ?? "",
      });
    } catch {
      setError("Koneksi bermasalah. Coba lagi.");
    }
  };

  useEffect(() => {
    muat();
    const detik = setInterval(() => setSekarang(Date.now()), 1000);
    return () => clearInterval(detik);
  }, [id]);

  const sisaMs = tagihan?.batas ? Math.max(0, new Date(tagihan.batas).getTime() - sekarang) : null;
  const waktuHabis = sisaMs === 0 && hasil !== "berhasil";

  const handleSelanjutnya = async () => {
    setMemproses(true);
    try {
      const res = await fetch("/api/booking", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: "accepted" }),
      });
      const data = await res.json();
      if (data.success) {
        setHasil("berhasil");
        showToast("Pembayaran berhasil! Meja Anda sudah terbooking.", "success");
      } else {
        setError(data.message || "Gagal mengonfirmasi pembayaran.");
      }
    } catch {
      showToast("Koneksi bermasalah. Coba lagi.", "error");
    } finally {
      setMemproses(false);
    }
  };

  const handleTidak = () => {
    setHasil("invalid");
    showToast("Pembayaran invalid", "error");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center p-4 py-10 font-sans">
      <div className="w-full max-w-md bg-white rounded-[32px] shadow-2xl border border-gray-100 p-8 text-center space-y-5">
        <div className="flex items-center justify-center gap-2 text-orange-600 font-black text-sm uppercase tracking-wider">
          <QrCode size={18} />
          <span>Pembayaran via QRIS</span>
        </div>

        {hasil === "berhasil" ? (
          <div className="space-y-3 py-6">
            <CheckCircle size={56} className="mx-auto text-emerald-500" />
            <p className="text-xl font-black text-slate-800">Pembayaran Berhasil</p>
            <p className="text-sm text-gray-500">{tagihan && rupiah(tagihan.jumlah)} untuk {tagihan?.tempat}</p>
          </div>
        ) : hasil === "invalid" ? (
          <div className="space-y-3 py-6">
            <XCircle size={56} className="mx-auto text-red-500" />
            <p className="text-xl font-black text-slate-800">Pembayaran Invalid</p>
            <button onClick={muat} className="px-6 py-3 rounded-2xl bg-orange-600 text-white font-black text-sm">Coba Lagi</button>
          </div>
        ) : error || waktuHabis ? (
          <div className="bg-red-50 text-red-600 text-sm font-bold p-4 rounded-2xl border border-red-100">
            {error || "Batas waktu pembayaran sudah habis. Pembayaran dianggap gagal."}
          </div>
        ) : !tagihan ? (
          <div className="py-16 text-gray-400"><Loader2 size={28} className="animate-spin mx-auto" /></div>
        ) : (
          <>
            <p className="text-sm font-bold text-gray-500">{tagihan.tempat}</p>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                {tagihan.tipe === "LUNAS" ? "Bayar Penuh" : "Bayar DP"}
              </p>
              <p className="text-4xl font-black text-slate-800">{rupiah(tagihan.jumlah)}</p>
            </div>
            <div className="bg-white border-2 border-dashed border-orange-300 rounded-3xl p-4 inline-block">
              <img src={tagihan.qr} alt="QR pembayaran simulasi" className="w-56 h-56" />
            </div>
            {sisaMs !== null && (
              <p role="timer" className="text-sm font-bold text-orange-700 tabular-nums">
                Sisa waktu {String(Math.floor(sisaMs / 60000)).padStart(2, "0")}:{String(Math.floor(sisaMs / 1000) % 60).padStart(2, "0")}
              </p>
            )}
            <p className="text-[11px] text-gray-400">QR simulasi, bukan QRIS asli. Tidak ada uang yang berpindah.</p>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={handleTidak} disabled={memproses} className="py-4 rounded-2xl border-2 border-red-200 text-red-600 font-black uppercase tracking-wider text-sm disabled:opacity-60">
                Tidak
              </button>
              <button onClick={handleSelanjutnya} disabled={memproses} className="py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black uppercase tracking-wider text-sm shadow-lg disabled:opacity-60">
                Selanjutnya
              </button>
            </div>
          </>
        )}

        <Link href={`/booking/success/${id}`} className="block text-blue-600 font-black text-xs uppercase tracking-widest hover:underline">
          Kembali ke Tiket
        </Link>
      </div>
    </div>
  );
}
