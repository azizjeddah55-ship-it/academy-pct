"use client";

export default function ExportMembershipRequestsButton() {
  const handleExport = () => {
    window.open(
      "/api/membership-requests/export",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <button
      type="button"
      onClick={handleExport}
      className="rounded-xl border border-yellow-500/30 bg-yellow-500/10 px-5 py-2.5 text-sm font-bold text-yellow-300 transition hover:bg-yellow-500/20"
    >
      حفظ جميع الطلبات PDF
    </button>
  );
}