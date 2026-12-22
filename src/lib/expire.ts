import prisma from "@/lib/prisma";
import { batasBayarBaru } from "@/lib/booking";

/**
 * Menandai booking yang melewati batas bayar sebagai "expired" (pembayaran gagal).
 * Dipanggil setiap kali data booking dibaca/diubah, jadi tidak perlu cron.
 */
export async function expireBookings() {
  // Status "paid" dari versi sebelumnya (menunggu konfirmasi owner) dianggap berhasil
  await prisma.booking.updateMany({ where: { status: "paid" }, data: { status: "accepted" } });
  // Booking lama yang sudah menunggu bayar sebelum fitur ini ada: timer mulai sekarang
  await prisma.booking.updateMany({
    where: { status: "pending_payment", batas_bayar: null },
    data: { batas_bayar: batasBayarBaru() },
  });
  await prisma.booking.updateMany({
    where: { status: "pending_payment", batas_bayar: { lte: new Date() } },
    data: { status: "expired" },
  });
}
