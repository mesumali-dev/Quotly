import type { ChartDataPoint, DashboardPeriod, DashboardRawData, DashboardViewModel, RecentActivity } from "@/types/dashboard";

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const RECENT_ACTIVITIES_LIMIT = 5;

function buildMonths(period: DashboardPeriod): ChartDataPoint[] {
  const today = new Date();
  const months: ChartDataPoint[] = [];

  if (period === 12) {
    const year = today.getFullYear();
    for (let i = 0; i < 12; i++) {
      months.push({
        monthKey: `${year}-${String(i + 1).padStart(2, "0")}`,
        name: MONTH_NAMES[i],
        year,
        monthIdx: i,
        quotations: 0,
        slips: 0,
        invoices: 0,
      });
    }
    return months;
  }

  for (let i = period - 1; i >= 0; i--) {
    const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
    const y = d.getFullYear();
    const m = d.getMonth();
    months.push({
      monthKey: `${y}-${String(m + 1).padStart(2, "0")}`,
      name: MONTH_NAMES[m],
      year: y,
      monthIdx: m,
      quotations: 0,
      slips: 0,
      invoices: 0,
    });
  }
  return months;
}

function formatDateRange(months: ChartDataPoint[]): string {
  if (months.length === 0) return "";
  const start = months[0];
  const end = months[months.length - 1];
  const lastDay = new Date(end.year, end.monthIdx + 1, 0).getDate();
  return `${MONTH_NAMES[start.monthIdx]} 1, ${start.year} - ${MONTH_NAMES[end.monthIdx]} ${lastDay}, ${end.year}`;
}

function accumulateChart(months: ChartDataPoint[], raw: DashboardRawData): ChartDataPoint[] {
  const lookup = new Map(months.map((m) => [m.monthKey, m]));

  raw.quotations.forEach((q) => {
    if (!q.issueDate) return;
    const month = lookup.get(q.issueDate.substring(0, 7));
    if (month) month.quotations += q.totals?.grandTotal || 0;
  });

  raw.invoices.forEach((inv) => {
    if (!inv.issueDate) return;
    const month = lookup.get(inv.issueDate.substring(0, 7));
    if (month) month.invoices += inv.totals?.grandTotal || 0;
  });

  raw.slips.forEach((slip) => {
    if (!slip.paymentDate) return;
    const month = lookup.get(slip.paymentDate.substring(0, 7));
    if (month) month.slips += slip.totalReceived || 0;
  });

  return months;
}

function buildRecentActivities(raw: DashboardRawData): RecentActivity[] {
  const list: RecentActivity[] = [];

  raw.invoices.forEach((inv) => {
    list.push({
      id: inv._id || inv.invoiceNumber || "",
      type: "Invoice",
      ref: inv.invoiceNumber || "N/A",
      clientName: inv.client?.name || "N/A",
      amount: inv.totals?.grandTotal,
      currency: inv.currency || "PKR",
      date: inv.issueDate || "",
    });
  });

  raw.slips.forEach((slip) => {
    list.push({
      id: slip._id || slip.slipNumber,
      type: "Slip",
      ref: slip.slipNumber || "N/A",
      clientName: slip.payerName || "N/A",
      amount: slip.totalReceived,
      currency: "PKR",
      date: slip.paymentDate || "",
    });
  });

  raw.quotations.forEach((q) => {
    list.push({
      id: q._id || q.quotationNumber,
      type: "Quotation",
      ref: q.quotationNumber || "N/A",
      clientName: q.client?.name || "N/A",
      amount: q.totals?.grandTotal,
      currency: q.currency || "PKR",
      date: q.issueDate || "",
    });
  });

  return list.sort((a, b) => (b.date ? new Date(b.date).getTime() : 0) - (a.date ? new Date(a.date).getTime() : 0)).slice(0, RECENT_ACTIVITIES_LIMIT);
}

export function buildDashboardViewModel(raw: DashboardRawData, selectedPeriod: DashboardPeriod): DashboardViewModel {
  const months = buildMonths(selectedPeriod);
  const chartData = accumulateChart(months, raw);
  const dateRangeText = formatDateRange(months);
  const totalPending = raw.slips.reduce((sum, slip) => sum + (slip.pendingAmount || 0), 0);

  return {
    counts: {
      quotations: raw.quotations.length,
      slips: raw.slips.length,
      invoices: raw.invoices.length,
      clients: raw.clients.length,
    },
    totalPending,
    dateRangeText,
    recentActivities: buildRecentActivities(raw),
    chartData,
    selectedPeriod,
  };
}
