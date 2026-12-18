import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import HomeClient from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Semua Tempat | NongkiYuk",
  description: "Jelajahi semua kafe, warkop, restoran, dan workspace di NongkiYuk.",
};

export default async function TempatPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const kategori = typeof params.kategori === "string" ? params.kategori : "Semua";
  const q = typeof params.q === "string" ? params.q : "";

  const daftarTempat = await prisma.tempat.findMany({
    include: {
      kategori: { include: { kategori: true } },
      places: { select: { rating: true } },
    },
    orderBy: { id_tempat: "asc" },
  });

  return <HomeClient tempatList={daftarTempat} catalog initialQuery={q} initialCategory={kategori} />;
}
