"use client";

import { useState } from "react";
import InvoiceForm from "@/components/InvoiceForm";
import InvoicePreview from "@/components/InvoicePreview";
import { defaultInvoice, InvoiceData } from "@/types/invoice";

export default function Home() {
  const [invoice, setInvoice] = useState<InvoiceData>(defaultInvoice);

  const handlePrint = () => {
    const printArea = document.getElementById("invoice-print-area");
    if (!printArea) return;

    const win = window.open("", "_blank", "width=800,height=900");
    if (!win) return;

    win.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <title>Fatura ${invoice.invoiceNumber}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { background: #fff; font-family: Arial, sans-serif; }
            @media print { body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
          </style>
        </head>
        <body>
          ${printArea.innerHTML}
        </body>
      </html>
    `);

    win.document.close();
    win.focus();
    setTimeout(() => {
      win.print();
      win.close();
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#06090d] flex flex-col" style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}>

      {/* Top navbar */}
      <header className="bg-[#0d1b2a] border-b border-[#1a2d42] flex-shrink-0">
        <div className="max-w-[1280px] mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#0056B3] flex items-center justify-center text-white font-bold text-sm">
              ✈
            </div>
            <div>
              <div className="text-white font-semibold text-sm tracking-wide">Gerador de Faturas</div>
              <div className="text-slate-500 text-xs">Flysmart Passagens</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1e2d3d] hover:bg-[#263d54] text-slate-300 text-sm transition-colors border border-[#2d3f55]"
            >
              🖨 Imprimir
            </button>
          </div>
        </div>
      </header>

      {/* Centered content wrapper */}
      <div className="flex flex-1 overflow-hidden max-w-[1280px] w-full mx-auto border-x border-[#1a2d42]">

        {/* LEFT — Form */}
        <div className="w-1/2 border-r border-[#1a2d42] flex flex-col overflow-hidden">
          <div className="px-6 py-4 border-b border-[#1a2d42] bg-[#0d1b2a]">
            <h2 className="text-white font-semibold text-base">Preencha os dados da fatura</h2>
            <p className="text-slate-500 text-xs mt-0.5">A pré-visualização será atualizada automaticamente</p>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-5">
            <InvoiceForm data={invoice} onChange={setInvoice} />
          </div>
        </div>

        {/* RIGHT — Preview */}
        <div className="w-1/2 flex flex-col overflow-hidden bg-[#0a1118]">
          <div className="px-6 py-4 border-b border-[#1a2d42] bg-[#0d1b2a]">
            <h2 className="text-white font-semibold text-base">Pré-visualização da Fatura</h2>
            <p className="text-slate-500 text-xs mt-0.5">Visualização em tempo real</p>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-8 flex justify-center">
            <div id="invoice-print-area">
              <InvoicePreview data={invoice} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
