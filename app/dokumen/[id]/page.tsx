import documents from "@/data/documents.json";
import Link from "next/link";
import { notFound } from "next/navigation";

// SERVER COMPONENT — no "use client"
export default async function DocumentDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const doc = documents.find((d) => d.id === id);

  if (!doc) notFound();

  return (
    <main className="min-h-screen bg-[#0D1B3E] flex items-center justify-center px-6 py-16">
      <div className="bg-[#1B2D5B] rounded-2xl p-10 max-w-lg w-full shadow-xl">
        <Link
          href="/"
          className="text-blue-300 text-sm hover:text-white transition-colors mb-6 inline-block"
        >
          ← Kembali ke Beranda
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <div
            className={`px-3 py-1 rounded-full text-xs font-bold ${
              doc.status === "verified"
                ? "bg-green-500 text-white"
                : "bg-yellow-400 text-[#1B2D5B]"
            }`}
          >
            {doc.status === "verified" ? "✓ Terverifikasi" : "⏳ Menunggu"}
          </div>
          <span className="text-blue-300 text-xs">{doc.type}</span>
        </div>

        <h1 className="text-white text-2xl font-extrabold mb-2">{doc.title}</h1>
        <p className="text-blue-300 text-sm mb-8">{doc.institution}</p>

        <div className="space-y-4">
          {[
            { label: "Pemilik", value: doc.owner },
            { label: "Institusi", value: doc.institution },
            { label: "Tanggal Dikeluarkan", value: doc.date },
            { label: "ID Dokumen", value: `DOK-${doc.id.padStart(6, "0")}` },
          ].map(({ label, value }) => (
            <div key={label} className="border-b border-blue-800 pb-3">
              <p className="text-blue-400 text-xs mb-1">{label}</p>
              <p className="text-white text-sm font-semibold">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

// Generate static params for known IDs
export async function generateStaticParams() {
  return documents.map((doc) => ({ id: doc.id }));
}
