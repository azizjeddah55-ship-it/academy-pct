import fs from "fs";
import path from "path";

export type Payment = {
  id: string;
  course: string;
  traineeName: string;
  receiptName: string;
  amount: string;
  country: string;
  createdAt: string;
  // علامة داخلية فقط ليعرف الموقع ما زالت الدفعة تنتظر قراراً أم لا
  status: "pending" | "approved" | "rejected";
  activationCode: string;
};

const dir = path.join(process.cwd(), "data");
const file = path.join(dir, "payments.json");

export function readPayments(): Payment[] {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(file)) fs.writeFileSync(file, "[]", "utf8");
  const txt = fs.readFileSync(file, "utf8").trim();
  const data = txt ? JSON.parse(txt) : [];
  if (!Array.isArray(data)) throw new Error("ملف الدفعات ليس قائمة صحيحة");
  return data;
}

export function writePayments(list: Payment[]) {
  fs.writeFileSync(file, JSON.stringify(list, null, 2), "utf8");
}

// توحيد الاسم: يتجاهل التشكيل والمسافات الزائدة ويوحّد (أ إ آ) و(ى ي) و(ة ه)
export function normalizeName(s: string) {
  return s
    .normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}