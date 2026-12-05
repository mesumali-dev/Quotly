import type { QuotationTypes } from "../quotationTypes";
import type { InvoiceTypes } from "../invoiceTypes";
import type { SlipType } from "../slipTypes";
import type { clientsType } from "../clientTypes";

export type DashboardPeriod = 12 | 6 | 3;

export interface RecentActivity {
  id: string;
  type: "Invoice" | "Slip" | "Quotation";
  ref: string;
  clientName: string;
  amount?: number;
  currency?: string;
  date: string;
}

export interface ChartDataPoint {
  monthKey: string;
  name: string;
  year: number;
  monthIdx: number;
  quotations: number;
  slips: number;
  invoices: number;
}

export interface DashboardCounts {
  quotations: number;
  slips: number;
  invoices: number;
  clients: number;
}

export interface DashboardRawData {
  quotations: QuotationTypes[];
  clients: clientsType[];
  invoices: InvoiceTypes[];
  slips: SlipType[];
}

export interface DashboardViewModel {
  counts: DashboardCounts;
  totalPending: number;
  dateRangeText: string;
  recentActivities: RecentActivity[];
  chartData: ChartDataPoint[];
  selectedPeriod: DashboardPeriod;
}
