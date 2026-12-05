import React from "react";
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import PdfLogo from "@/components/common/pdf/PdfLogo";
import { SlipType } from "@/types/slipTypes";
import { CompanySettings } from "@/types/settingsTypes";

// Brand palette (matches enterprise quotation spec)
const C = {
  brandMain: "#1c1c1c",
  accent: "#b3802b",
  text: "#334155",
  light: "#64748B",
  border: "#E2E8F0",
  surface: "#F8FAFC",
  muted: "#555555",
  subtitle: "#374151",
  divider: "#888888",
};

const styles = StyleSheet.create({
  page: { paddingTop: 35, paddingHorizontal: 40, paddingBottom: 45, fontFamily: "Helvetica", fontSize: 10, color: C.text, backgroundColor: "#fff", lineHeight: 1.5 },

  // ── HEADER ──
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", paddingBottom: 18, borderBottomWidth: 2.5, borderBottomColor: C.accent, marginBottom: 22 },
  logoContainer: { justifyContent: "center" },
  headerMeta: { alignItems: "flex-end" },
  docTitle: { fontSize: 22, fontFamily: "Helvetica-Bold", color: C.accent, textAlign: "right", lineHeight: 1, letterSpacing: -0.4 },
  docSubtitle: { fontSize: 10, color: C.subtitle, fontFamily: "Helvetica", marginTop: 3, textAlign: "right" },

  // ── META BAR ──
  metaBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 18 },
  metaRight: { flexDirection: "row" },
  metaBox: { flexDirection: "row", alignItems: "baseline", marginLeft: 32 },
  metaBoxMain: { flexDirection: "row", alignItems: "baseline" },
  metaLbl: { fontSize: 8.5, color: C.light, marginRight: 4 },
  metaVal: { fontSize: 8.5, color: C.light },

  // ── ADDRESS SECTION ──
  addressSection: { flexDirection: "row", marginBottom: 22, borderTopWidth: 1, borderBottomWidth: 1, borderColor: C.border, paddingVertical: 9 },
  addressBlock: { flex: 1, paddingRight: 12 },
  addressBlockTo: { flex: 1, paddingLeft: 16, borderLeftWidth: 1.2, borderLeftColor: C.accent },
  addressTitle: { fontSize: 8.5, fontFamily: "Helvetica-Bold", textTransform: "uppercase", color: C.text, marginBottom: 4, letterSpacing: 0.4 },
  addressName: { fontSize: 10.5, fontFamily: "Helvetica-Bold", color: C.brandMain, marginBottom: 2 },
  addressDetail: { fontSize: 8.5, color: C.text, lineHeight: 1.5 },
  emailText: { color: C.accent },

  // ── SLIP INFO SECTION ──
  infoContainer: { marginBottom: 20, borderWidth: 1, borderColor: C.border },
  infoRow: { flexDirection: "row", alignItems: "center" },
  infoTh: { backgroundColor: C.surface, color: C.brandMain, fontFamily: "Helvetica-Bold", paddingVertical: 5, paddingHorizontal: 9, fontSize: 7.5, textTransform: "uppercase", letterSpacing: 0.5, borderBottomWidth: 1.5, borderBottomColor: C.accent },
  infoTd: { paddingVertical: 5, paddingHorizontal: 9, fontSize: 8.5, color: C.light, borderBottomWidth: 1, borderBottomColor: C.border },
  infoTdLast: { borderBottomWidth: 0 },
  colLabel: { width: "30%", backgroundColor: C.surface, color: C.brandMain, fontFamily: "Helvetica-Bold", borderRightWidth: 1, borderRightColor: C.border },
  colValue: { width: "70%" },

  // ── TOTALS ──
  summaryContainer: { flexDirection: "row", justifyContent: "flex-end", marginTop: 14 },
  totalsTable: { width: 190 },
  totalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 4, paddingHorizontal: 4 },
  totalRowDivider: { borderBottomWidth: 1, borderBottomColor: C.accent },
  totalLbl: { color: C.light, fontSize: 8.5 },
  totalVal: { color: C.brandMain, fontSize: 8.5 },
  balanceRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 5, paddingHorizontal: 4, marginTop: 2 },
  balanceLbl: { color: C.brandMain, fontFamily: "Helvetica-Bold", fontSize: 9.5, textTransform: "uppercase" },
  balanceVal: { color: C.brandMain, fontFamily: "Helvetica-Bold", fontSize: 10 },

  // ── TERMS / RICH CONTENT ──
  richContent: { marginTop: 22, paddingTop: 16, borderTopWidth: 1, borderTopColor: C.divider },
  termsTitle: { fontFamily: "Helvetica-Bold", color: C.accent, marginBottom: 4, fontSize: 10 },
  termsText: { fontSize: 9, color: C.text, lineHeight: 1.6 },

  // ── FOOTER ──
  footer: { position: "absolute", bottom: 25, left: 40, right: 40 },
  footerInner: { paddingTop: 8, borderTopWidth: 0.8, borderTopColor: C.accent, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  footerLeft: { fontSize: 7.5, fontFamily: "Helvetica-Bold", color: C.accent },
  footerInfoText: { fontSize: 7.5, color: C.divider },
});

const formatDate = (d?: string) => {
  if (!d) return "";
  const dt = new Date(d);
  return isNaN(dt.getTime()) ? d : dt.toLocaleDateString();
};

const getPaymentOption = (item: SlipType) => {
  if (item.paymentOption) return item.paymentOption;
  if (item.pendingAmount === 0) return "Full";
  if (item.pendingAmount === item.totalAmount) return "Unpaid";
  return "Partial";
};

const PaymentSlipPDF = ({ data, company: dynamicCompany }: { data: SlipType; company?: CompanySettings }) => {
  const company = {
    name: dynamicCompany?.companyName,
    address: dynamicCompany?.address,
    contact: dynamicCompany?.contactNumber,
    email: dynamicCompany?.email,
    website: dynamicCompany?.website,
  };

  const currency = dynamicCompany?.defaultCurrency || "AED";

  return (
    <Document>
      <Page size="A4" style={styles.page} wrap>
        {/* <======< Header >======> */}
        <View style={styles.headerRow}>
          <View style={styles.logoContainer}>
            <PdfLogo />
          </View>
          <View style={styles.headerMeta}>
            <Text style={styles.docTitle}>PAYMENT SLIP</Text>
            {data.refInvoiceNumber ? <Text style={styles.docSubtitle}>Invoice Ref: {data.refInvoiceNumber}</Text> : null}
          </View>
        </View>

        {/* <======< Metadata >======> */}
        <View style={styles.metaBar}>
          <View style={styles.metaBoxMain}>
            <Text style={styles.metaLbl}>Slip No:</Text>
            <Text style={styles.metaVal}>{data.slipNumber}</Text>
          </View>
          <View style={styles.metaRight}>
            {data.paymentDate ? (
              <View style={styles.metaBox}>
                <Text style={styles.metaLbl}>Date:</Text>
                <Text style={styles.metaVal}>{formatDate(data.paymentDate)}</Text>
              </View>
            ) : null}
          </View>
        </View>

        {/* <======< Address >======> */}
        <View style={styles.addressSection}>
          <View style={styles.addressBlock}>
            <Text style={styles.addressTitle}>Company</Text>
            <Text style={styles.addressName}>{company.name}</Text>
            {company.address ? <Text style={styles.addressDetail}>{company.address}</Text> : null}
            {company.email ? <Text style={[styles.addressDetail, styles.emailText]}>{company.email}</Text> : null}
            {company.contact ? <Text style={styles.addressDetail}>{company.contact}</Text> : null}
          </View>
          <View style={styles.addressBlockTo}>
            <Text style={styles.addressTitle}>Payer</Text>
            <Text style={styles.addressName}>{data.payerName}</Text>
            {data.payerContact ? <Text style={styles.addressDetail}>{data.payerContact}</Text> : null}
          </View>
        </View>

        {/* <======< Slip Info >======> */}
        <View style={styles.infoContainer}>
          <View style={styles.infoRow} wrap={false}>
            <Text style={[styles.infoTd, styles.colLabel]}>Payment Option</Text>
            <Text style={[styles.infoTd, styles.colValue]}>{getPaymentOption(data) === "Unpaid" ? "Not Paid" : `${getPaymentOption(data)} Payment`}</Text>
          </View>
          <View style={styles.infoRow} wrap={false}>
            <Text style={[styles.infoTd, data.paymentPurpose ? {} : styles.infoTdLast, styles.colLabel]}>Payment Mode</Text>
            <Text style={[styles.infoTd, data.paymentPurpose ? {} : styles.infoTdLast, styles.colValue]}>{data.paymentMode || "N/A"}</Text>
          </View>
          {data.paymentPurpose ? (
            <View style={styles.infoRow} wrap={false}>
              <Text style={[styles.infoTd, styles.infoTdLast, styles.colLabel]}>Payment Purpose</Text>
              <Text style={[styles.infoTd, styles.infoTdLast, styles.colValue]}>{data.paymentPurpose}</Text>
            </View>
          ) : null}
        </View>

        {/* <======< Totals >======> */}
        <View style={styles.summaryContainer} wrap={false}>
          <View style={styles.totalsTable}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLbl}>Total Amount</Text>
              <Text style={styles.totalVal}>{(data.totalAmount || 0).toFixed(2)} {currency}</Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLbl}>Total Received</Text>
              <Text style={styles.totalVal}>{(data.totalReceived || 0).toFixed(2)} {currency}</Text>
            </View>
            <View style={[styles.totalRow, styles.totalRowDivider]}>
              <Text style={styles.totalLbl}>Last Received</Text>
              <Text style={styles.totalVal}>{(data.lastReceived || 0).toFixed(2)} {currency}</Text>
            </View>
            <View style={styles.balanceRow}>
              <Text style={styles.balanceLbl}>PENDING AMOUNT</Text>
              <Text style={styles.balanceVal}>{(data.pendingAmount || 0).toFixed(2)} {currency}</Text>
            </View>
          </View>
        </View>

        {/* <======< Footer >======> */}
        <View fixed style={styles.footer}>
          <View style={styles.footerInner}>
            <Text style={styles.footerLeft}>{company.name}</Text>
            <Text style={styles.footerInfoText}>{[company.website, company.email, company.contact].filter(Boolean).join("   ·   ")}</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
};

export default PaymentSlipPDF;
