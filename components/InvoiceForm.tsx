"use client";

import { InvoiceData } from "@/types/invoice";

interface InvoiceFormProps {
  data: InvoiceData;
  onChange: (data: InvoiceData) => void;
}

const inputClass =
  "w-full bg-[#1e2a3a] border border-[#2d3f55] rounded px-2 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#0078d4] focus:ring-1 focus:ring-[#0078d4] transition-colors";

const labelClass = "block text-[10px] font-medium text-slate-500 mb-0.5 uppercase tracking-wider";

function Section({ title, color = "#0078d4", children }: { title: string; color?: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#0f1923] border border-[#1e2d3d] rounded-lg px-3 py-2.5 mb-2">
      <div className="flex items-center gap-1.5 mb-2">
        <span className="w-1 h-3 rounded-full inline-block flex-shrink-0" style={{ background: color }} />
        <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color }}>{title}</span>
      </div>
      <div className="space-y-1.5">{children}</div>
    </div>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <div className="flex gap-2">{children}</div>;
}

function Field({ label, children, flex = 1 }: { label: string; children: React.ReactNode; flex?: number }) {
  return (
    <div style={{ flex }}>
      <label className={labelClass}>{label}</label>
      {children}
    </div>
  );
}

export default function InvoiceForm({ data, onChange }: InvoiceFormProps) {
  const set = (field: keyof InvoiceData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      onChange({ ...data, [field]: e.target.value });

  return (
    <div>
      <Section title="Informações da Fatura">
        <Row>
          <Field label="Número da Fatura">
            <input className={inputClass} value={data.invoiceNumber} onChange={set("invoiceNumber")} placeholder="FLY-00000" />
          </Field>
          <Field label="Data da Fatura">
            <input className={inputClass} value={data.invoiceDate} onChange={set("invoiceDate")} placeholder="dd/mm/aaaa" />
          </Field>
        </Row>
      </Section>

      <Section title="Cliente">
        <Row>
          <Field label="Nome / Empresa" flex={2}>
            <input className={inputClass} value={data.clientName} onChange={set("clientName")} placeholder="NOME DO CLIENTE" />
          </Field>
          <Field label="CNPJ / CPF" flex={2}>
            <input className={inputClass} value={data.clientCpfCnpj} onChange={set("clientCpfCnpj")} placeholder="000.000.000-00" />
          </Field>
        </Row>
      </Section>

      <Section title="Passagem Aérea">
        <Row>
          <Field label="Passageiro(s)" flex={3}>
            <input className={inputClass} value={data.passengerName} onChange={set("passengerName")} placeholder="NOME DO PASSAGEIRO" />
          </Field>
          <Field label="Companhia" flex={2}>
            <input className={inputClass} value={data.airline} onChange={set("airline")} placeholder="Azul" />
          </Field>
          <Field label="Localizador" flex={2}>
            <input className={inputClass} value={data.locator} onChange={set("locator")} placeholder="XXXXXX" />
          </Field>
        </Row>
        <Row>
          <Field label="Data de Ida">
            <input className={inputClass} value={data.departureDate} onChange={set("departureDate")} placeholder="dd/mm/aaaa" />
          </Field>
          <Field label="Data de Volta">
            <input className={inputClass} value={data.returnDate} onChange={set("returnDate")} placeholder="dd/mm/aaaa" />
          </Field>
          <Field label="Origem">
            <input className={inputClass} value={data.origin} onChange={set("origin")} placeholder="GIG" />
          </Field>
          <Field label="Destino">
            <input className={inputClass} value={data.destination} onChange={set("destination")} placeholder="CWB" />
          </Field>
        </Row>
      </Section>

      <Section title="Valores" color="#00c896">
        <Row>
          <Field label="Valor Total (R$)">
            <input className={inputClass} value={data.totalValue} onChange={set("totalValue")} placeholder="0,00" />
          </Field>
          <Field label="Desconto (R$)">
            <input className={inputClass} value={data.discount} onChange={set("discount")} placeholder="0,00" />
          </Field>
        </Row>
      </Section>

      <Section title="Status & Observações">
        <Row>
          <Field label="Status">
            <select className={inputClass} value={data.status} onChange={set("status")}>
              <option value="Emissão">Emissão</option>
              <option value="Pendente">Pendente</option>
              <option value="Pago">Pago</option>
              <option value="Cancelado">Cancelado</option>
            </select>
          </Field>
          <Field label="Data de Solicitação">
            <input className={inputClass} value={data.requestDate} onChange={set("requestDate")} placeholder="dd/mm/aaaa" />
          </Field>
        </Row>
        <Field label="Observações">
          <textarea
            className={`${inputClass} resize-none`}
            rows={2}
            value={data.observations}
            onChange={set("observations")}
            placeholder="Observações adicionais..."
          />
        </Field>
      </Section>
    </div>
  );
}
