import { NextResponse, NextRequest } from "next/server";
import QRCode from "qrcode";
import prisma from "@/lib/prisma";
import { expireBookings } from "@/lib/expire";
import { hitungTagihan, TipeBayar } from "@/lib/booking";

// SIMULASI pembayaran: QR dibuat sendiri, tidak terhubung ke bank/e-wallet mana pun.
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await expireBookings();

    const booking = await prisma.booking.findUnique({ where: { id } });
    if (!booking) {
      return NextResponse.json({ success: false, message: "Booking tidak ditemukan" }, { status: 404 });
    }
    if (booking.status !== "pending_payment") {
      return NextResponse.json(
        {
          success: false,
          message: booking.status === "expired"
            ? "Batas waktu pembayaran sudah habis. Pembayaran dianggap gagal."
            : "Booking ini tidak sedang menunggu pembayaran.",
        },
        { status: 409 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const tipe: TipeBayar = body?.tipe_bayar === "LUNAS" ? "LUNAS" : "DP";
    const jumlahBayar = hitungTagihan(booking, tipe);
    const orderId = `NY-SIM-${id.slice(-6).toUpperCase()}`;
    const qr = await QRCode.toDataURL(
      `NONGKIYUK SIMULASI (bukan QRIS)\n${orderId}\n${tipe} Rp ${jumlahBayar}`,
      { width: 320, margin: 2 }
    );

    await prisma.booking.update({
      where: { id },
      data: { midtrans_id: orderId, midtrans_qr: qr, tipe_bayar: tipe, jumlah_bayar: jumlahBayar },
    });

    return NextResponse.json({ success: true, qr, tipe_bayar: tipe, jumlah_bayar: jumlahBayar });
  } catch (error) {
    console.error("API PAY-DP ERROR:", error);
    return NextResponse.json({ success: false, message: "Gagal membuat QR pembayaran." }, { status: 500 });
  }
}
