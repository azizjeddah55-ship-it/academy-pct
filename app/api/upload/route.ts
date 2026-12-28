import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const slug = form.get("slug") as string;
  const type = form.get("type") as string; // video1 | video2 | video3 | pdf
  const file = form.get("file") as File;

  if (!slug || !type || !file) return NextResponse.json({ error: "بيانات ناقصة" }, { status: 400 });

  const ext = type === "pdf" ? "pdf" : "mp4";
  const fileName = type === "pdf" ? "material.pdf" : `${type}.mp4`;
  const uploadDir = path.join(process.cwd(), "public", "uploads", slug);
  
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const buffer = Buffer.from(await file.arrayBuffer());
  const filePath = path.join(uploadDir, fileName);
  fs.writeFileSync(filePath, buffer);

  return NextResponse.json({ ok: true, path: `https://jrjsnnkubbeptbwwasoc.supabase.co/storage/v1/object/public/academy-media/uploads/${slug}/${fileName}` });
}