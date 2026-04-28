"use client";

import Link from "next/link";
import { useState } from "react";

type Document = {
  id: string;
  title: string;
  owner: string;
  institution: string;
  type: string;
  status: string;
  date: string;
};

export default function DocumentList({ documents }: { documents: Document[] }) {
  const [filter, setFilter] = useState<"semua" | "verified" | "pending">("semua");

  const filtered =
    filter === "semua" ? documents : documents.filter((d) => d.status === filter);

  return (
    <section className="py-16 px-8 bg-[#0D1B3E]" id="dokumen">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-white text-3xl font-bold text-center mb-4">
          Dokumen Terdaftar
        </h2>
        <p className="text-blue-300 text-sm text-center mb-10">
          Data diambil dari API lokal <code className="bg-blue-900 px-1 rounded">/api/documents</code>
        </p>

        {/* Filter buttons — interaksi client */}
        <div className="flex justify-center gap-3 mb-8">
          {(["semua", "verified", "pending"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                filter === f
                  ? "bg-yellow-400 text-[#1B2D5B]"
                  : "border border-blue-400 text-blue-300 hover:bg-blue-900"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Document cards */}
        <div className="space-y-4">
          {filtered.map((doc) => (
            <Link
              key={doc.id}
              href={`/dokumen/${doc.id}`}
              className="block bg-[#1B2D5B] rounded-xl p-5 flex items-center justify-between hover:bg-[#243d7a] transition-colors group"
            >
              <div>
                <p className="text-white font-bold text-sm group-hover:text-yellow-300 transition-colors">
                  {doc.title}
                </p>
                <p className="text-blue-300 text-xs mt-1">
                  {doc.owner} · {doc.institution}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    doc.status === "verified"
                      ? "bg-green-500 text-white"
                      : "bg-yellow-400 text-[#1B2D5B]"
                  }`}
                >
                  {doc.status === "verified" ? "✓ Verified" : "⏳ Pending"}
                </span>
                <span className="text-blue-400 text-lg">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
