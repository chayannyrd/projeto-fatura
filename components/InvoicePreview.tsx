"use client";

import Image from "next/image";
import { InvoiceData } from "@/types/invoice";

interface InvoicePreviewProps {
  data: InvoiceData;
}

const tdStyle: React.CSSProperties = {
  padding: "9px 10px",
  borderTop: "1px solid #e8e8e8",
  borderBottom: "2px solid #ccc",
  color: "#333",
};

export default function InvoicePreview({ data }: InvoicePreviewProps) {
  const parseValue = (v: string) =>
    parseFloat((v || "0").replace(/\./g, "").replace(",", ".")) || 0;

  const fmt = (v: string) =>
    parseValue(v)
      .toFixed(2)
      .replace(".", ",")
      .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  const netTotal = (parseValue(data.totalValue) - parseValue(data.discount))
    .toFixed(2)
    .replace(".", ",")
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  return (
    <div style={{
      background: "#e8e8e8",
      borderRadius: 6,
      padding: "32px 28px",
      width: "100%",
      maxWidth: 660,
    }}>
      <div style={{
        background: "#fff",
        fontFamily: "Arial, sans-serif",
        borderRadius: 3,
        padding: "36px 32px 40px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.10)",
      }}>

        {/* HEADER */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div style={{ width: 70, height: 40, position: "relative" }}>
            <Image
              src="/logo.png"
              alt="Flysmart"
              fill
              sizes="70px"
              style={{ objectFit: "contain", objectPosition: "left center" }}
            />
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ color: "#0056B3", fontWeight: "bold", fontSize: 15 }}>
              {data.invoiceNumber || "FLY-00000"}
            </div>
            <div style={{ color: "#545454", fontSize: 11, marginTop: 3 }}>
              Data da Fatura: {data.invoiceDate}
            </div>
          </div>
        </div>

        <hr style={{ border: "none", borderTop: "1px solid #e0e0e0", marginBottom: 18 }} />

        {/* CLIENTE */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12.5, color: "#111", marginBottom: 5 }}>
              <strong>Cliente:</strong> {data.clientName || "—"}
            </div>
            <div style={{ fontSize: 12.5, color: "#111", lineHeight: 1.5 }}>
              <strong>CNPJ/CPF:</strong>{" "}
              <span style={{ color: "#444" }}>
                {data.clientCpfCnpj || "Informar CPF ou CNPJ para criar link de pagamento"}
              </span>
            </div>
          </div>
          <div style={{ textAlign: "right", fontSize: 11.5, color: "#444", lineHeight: 1.7, marginLeft: 24 }}>
            <div>Flysmart Passagens LTDA</div>
            <div>51.709.256/0001-03</div>
          </div>
        </div>

        {/* ITENS DA VENDA */}
        <div style={{ color: "#0056B3", fontWeight: "bold", fontSize: 14.5, marginBottom: 6 }}>
          Itens da Venda
        </div>
        <div style={{ height: 3, background: "#0056B3", marginBottom: 0 }} />

        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11.5 }}>
          <thead>
            <tr>
              {[
                { label: "TIPO", align: "left", w: "13%" },
                { label: "DESCRIÇÃO", align: "left", w: "35%" },
                { label: "PREÇO", align: "left", w: "18%" },
                { label: "DESCONTO", align: "right", w: "18%" },
                { label: "TOTAL", align: "right", w: "16%" },
              ].map((h) => (
                <th
                  key={h.label}
                  style={{
                    background: "#0056B3",
                    color: "#fff",
                    padding: "9px 10px",
                    textAlign: h.align as "left" | "right",
                    fontWeight: "normal",
                    width: h.w,
                    border: "1px solid #1a6fd4",
                  }}
                >
                  {h.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr style={{ background: "#fff" }}>
              <td style={tdStyle}>Serviço</td>
              <td style={tdStyle}>Passagem Aérea</td>
              <td style={tdStyle}>R$ {fmt(data.totalValue)}</td>
              <td style={{ ...tdStyle, textAlign: "right" }}>R$ {fmt(data.discount)}</td>
              <td style={{ ...tdStyle, textAlign: "right" }}>R$ {netTotal}</td>
            </tr>
            <tr style={{ background: "#f2f2f2" }}>
              <td colSpan={3} style={{
                padding: "10px 16px 10px 10px",
                borderTop: "2px solid #ccc",
                borderBottom: "1px solid #ddd",
                textAlign: "right",
                fontWeight: "bold",
                fontSize: 12,
                color: "#333",
              }}>
                TOTAL
              </td>
              <td colSpan={2} style={{
                padding: "10px 10px",
                borderTop: "2px solid #ccc",
                borderBottom: "1px solid #ddd",
                textAlign: "right",
                fontWeight: "bold",
                fontSize: 14,
                color: "#0056B3",
              }}>
                R$ {netTotal}
              </td>
            </tr>
          </tbody>
        </table>

        {/* DESCRIÇÃO DA VENDA */}
        <div style={{ marginTop: 24 }}>
          <div style={{ color: "#0056B3", fontWeight: "bold", fontSize: 14.5, marginBottom: 6 }}>
            Descrição da Venda
          </div>
          <div style={{ height: 3, background: "#0056B3", marginBottom: 0 }} />
          <div style={{
            border: "1px solid #ddd",
            padding: "16px 18px",
            fontSize: 11.5,
            color: "#444",
            lineHeight: 1.9,
          }}>
            <div>Nome do(s) Passageiro(s): {data.passengerName || "—"}</div>
            <div style={{ marginTop: 8 }}>
              <div>Localizador: {data.locator}</div>
              <div>Companhia Aérea: {data.airline}</div>
              <div>Data de Ida: {data.departureDate}</div>
              <div>Data de Volta: {data.returnDate}</div>
              <div>De: {data.origin}</div>
              <div>Para: {data.destination}</div>
            </div>
            <div style={{ marginTop: 8 }}>
              <div>Valor Total da Venda: R${netTotal}</div>
              <div>Status: {data.status}</div>
              <div>Observações: {data.observations}</div>
            </div>
            <div style={{ marginTop: 8 }}>
              Data de Solicitação: {data.requestDate}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
