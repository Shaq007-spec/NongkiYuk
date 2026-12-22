// Helper booking yang dipakai bersama oleh halaman user, dashboard owner, dan API.

/** Tanggal hari ini (WIB) dalam format "YYYY-MM-DD". Aman dipakai di server ber-zona UTC (Vercel). */
export function todayWIB(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export const BOOKING_FEE = 10000; // dipakai jika booking tanpa pre-order menu

export const BATAS_BAYAR_MENIT = 30;

export const batasBayarBaru = () => new Date(Date.now() + BATAS_BAYAR_MENIT * 60_000);

export type TipeBayar = "DP" | "LUNAS";

/** Nominal yang harus dibayar untuk pilihan DP (50%) atau lunas. */
export function hitungTagihan(
  booking: { total_harga?: number | null; dp_harga?: number | null },
  tipe: TipeBayar
): number {
  const total = booking.total_harga || 0;
  if (total <= 0) return booking.dp_harga || BOOKING_FEE;
  return Math.round(tipe === "LUNAS" ? total : booking.dp_harga || Math.ceil(total / 2));
}

export interface ItemPesanan {
  qty: number;
  nama: string;
  subtotal: number;
}

/** Memisahkan catatan booking menjadi catatan pelanggan dan daftar menu pre-order. */
export function parsePreorder(catatan?: string | null): { catatan: string; items: ItemPesanan[] } {
  const [bebas = "", blok = ""] = (catatan || "").split("[PRE-ORDER MENU]");
  const items: ItemPesanan[] = [];
  for (const baris of blok.split("\n")) {
    const m = baris.trim().match(/^-\s*(\d+)x\s+(.+)\s+\(Rp\s*([\d.,]+)\)$/);
    if (m) items.push({ qty: Number(m[1]), nama: m[2], subtotal: Number(m[3].replace(/[.,]/g, "")) });
  }
  const teks = bebas.trim();
  return { catatan: teks === "-" ? "" : teks, items };
}

export const rupiah = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;
