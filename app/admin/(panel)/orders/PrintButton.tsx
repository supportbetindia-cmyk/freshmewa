"use client";

export default function PrintButton({ label = "Print" }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-primary h-11 print:hidden">
      {label}
    </button>
  );
}
