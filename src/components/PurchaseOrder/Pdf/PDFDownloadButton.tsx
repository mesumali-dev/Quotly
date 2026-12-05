"use client";

import React, { useState } from "react";
import { pdf } from "@react-pdf/renderer";

interface PDFDownloadButtonProps {
  document: Parameters<typeof pdf>[0];
  fileName: string;
  className?: string;
  title?: string;
  children: React.ReactNode;
}

export default function PDFDownloadButton({
  document,
  fileName,
  className = "",
  title = "Download",
  children,
}: PDFDownloadButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleDownload = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (loading) return;

    setLoading(true);
    try {
      const blob = await pdf(document).toBlob();
      const url = URL.createObjectURL(blob);

      const a = window.document.createElement("a");
      a.href = url;
      a.download = `${fileName}.pdf`;
      window.document.body.appendChild(a);
      a.click();

      window.document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Failed to generate PDF:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={loading}
      className={`${className} ${loading ? "cursor-wait opacity-75" : ""}`}
      title={loading ? "Generating PDF..." : title}
    >
      {loading ? (
        <span className="flex items-center justify-center">
          <svg className="animate-spin h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </span>
      ) : (
        children
      )}
    </button>
  );
}
