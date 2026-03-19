export interface InvoiceData {
  // Fatura info
  invoiceNumber: string;
  invoiceDate: string;

  // Cliente
  clientName: string;
  clientCpfCnpj: string;

  // Passageiro
  passengerName: string;
  locator: string;
  airline: string;
  departureDate: string;
  returnDate: string;
  origin: string;
  destination: string;

  // Valores
  totalValue: string;
  discount: string;

  // Status
  status: string;
  observations: string;
  requestDate: string;
}

export const defaultInvoice: InvoiceData = {
  invoiceNumber: "FLY-18029",
  invoiceDate: "10/03/2026",
  clientName: "GABRIEL CODEMAR",
  clientCpfCnpj: "",
  passengerName: "MARIANA VALENTIM",
  locator: "DSKTKB",
  airline: "Azul",
  departureDate: "25/03/2026",
  returnDate: "26/03/2026",
  origin: "GIG",
  destination: "CWB",
  totalValue: "1800,00",
  discount: "0,00",
  status: "Emissão",
  observations: "",
  requestDate: "10/03/2026",
};
