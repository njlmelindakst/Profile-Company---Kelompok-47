import { NextResponse } from "next/server";
import documents from "@/data/documents.json";

// GET /api/documents — returns all documents
export async function GET() {
  return NextResponse.json(documents);
}
