"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-xl bg-blue-700 px-7 py-3 font-black text-white shadow-md transition hover:bg-blue-800"
    >
      طباعة PDF
    </button>
  );
}