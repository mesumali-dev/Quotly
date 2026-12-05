import React from "react";
import { Document, Page, Text, View, StyleSheet, Font, Svg, Path } from "@react-pdf/renderer";
import PdfLogo from "@/components/common/pdf/PdfLogo";
import { SlipType } from "@/types/slipTypes";
import { CompanySettings } from "@/types/settingsTypes";

// <======< Register Fonts >======>
const isBrowser = typeof window !== "undefined";
Font.register({
  family: "Roboto",
  fonts: [
    { src: isBrowser ? `${window.location.origin}/fonts/Roboto-Regular.ttf` : "https://fonts.gstatic.com/s/roboto/v51/KFOMCnqEu92Fr1ME7kSn66aGLdTylUAMQXC89YmC2DPNWubEbWmT.ttf", fontWeight: 400 },
    { src: isBrowser ? `${window.location.origin}/fonts/Roboto-Medium.ttf` : "https://fonts.gstatic.com/s/roboto/v51/KFOMCnqEu92Fr1ME7kSn66aGLdTylUAMQXC89YmC2DPNWub2bWmT.ttf", fontWeight: 500 },
    { src: isBrowser ? `${window.location.origin}/fonts/Roboto-Bold.ttf` : "https://fonts.gstatic.com/s/roboto/v51/KFOMCnqEu92Fr1ME7kSn66aGLdTylUAMQXC89YmC2DPNWuYjammT.ttf", fontWeight: 700 },
  ],
});

Font.register({
  family: "Arimo",
  fonts: [
    { src: isBrowser ? `${window.location.origin}/fonts/Arimo-Regular.ttf` : "https://fonts.gstatic.com/s/arimo/v36/P5sfzZCDf9_T_3cV7NCUECyoxNk37cxsBw.ttf", fontWeight: 400 },
    { src: isBrowser ? `${window.location.origin}/fonts/Arimo-Bold.ttf` : "https://fonts.gstatic.com/s/arimo/v36/P5sfzZCDf9_T_3cV7NCUECyoxNk3CstsBw.ttf", fontWeight: 700 },
  ],
});

// Brand palette (matches Quotly logo & dashboard spec)
const C = {
  brandMain: "#050403",
  accent: "#F95F07",
  accentSurface: "#FFF5EF",
  accentBorder: "#F3D5C2",
  text: "#334155",
  light: "#64748B",
  border: "#E2E8F0",
  surface: "#F8FAFC",
  muted: "#555555",
  subtitle: "#374151",
  divider: "#888888",
};

const styles = StyleSheet.create({
  page: { paddingTop: 28, paddingHorizontal: 40, paddingBottom: 70, fontFamily: "Roboto", fontSize: 10, color: C.text, backgroundColor: "#fff", lineHeight: 1.5 },

  // ── HEADER ──
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingBottom: 14, borderBottomWidth: 1.5, borderBottomColor: C.accent, marginBottom: 16 },
  logoContainer: { justifyContent: "center" },
  headerMeta: { alignItems: "flex-end", justifyContent: "center" },
  docTitle: { fontSize: 25, fontFamily: "Arimo", fontWeight: 700, color: C.brandMain, textAlign: "right", lineHeight: 1, letterSpacing: 0.5 },
  docTitleBar: { width: 115, height: 1.8, backgroundColor: C.accent, marginTop: 4, marginBottom: 5 },
  docSubtitle: { fontSize: 8.5, color: "#475569", fontFamily: "Roboto", fontWeight: 500, textTransform: "uppercase", letterSpacing: 2, textAlign: "right", lineHeight: 1.2 },
  refInvoiceLine: { marginTop: 3, textAlign: "right", flexDirection: "row", alignItems: "baseline" },
  refInvoiceLbl: { fontSize: 8.5, color: "#64748b", fontFamily: "Roboto", fontWeight: 400 },
  refInvoiceVal: { fontSize: 8.5, color: C.brandMain, fontFamily: "Roboto", fontWeight: 700, marginLeft: 3 },

  // ── META BAR ──
  metaBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingBottom: 10, borderBottomWidth: 0.8, borderBottomColor: "#e5e7eb", marginBottom: 18 },
  metaRight: { flexDirection: "row" },
  metaBox: { flexDirection: "row", alignItems: "baseline", marginLeft: 32 },
  metaBoxMain: { flexDirection: "row", alignItems: "baseline" },
  metaLbl: { fontSize: 9, color: "#374151", fontFamily: "Roboto", fontWeight: 400, marginRight: 4 },
  metaVal: { fontSize: 9, color: C.brandMain, fontFamily: "Roboto", fontWeight: 500 },

  // ── ADDRESS SECTION ──
  addressSection: { flexDirection: "row", marginBottom: 20, paddingVertical: 4 },
  addressBlock: { flex: 1, paddingRight: 12 },
  addressBlockTo: { flex: 1, paddingLeft: 18, borderLeftWidth: 1.2, borderLeftColor: C.accent },
  addressTitle: { fontSize: 9, fontFamily: "Roboto", fontWeight: 700, textTransform: "uppercase", color: C.accent, marginBottom: 4, letterSpacing: 0.6 },
  addressName: { fontSize: 11, fontFamily: "Roboto", fontWeight: 700, color: C.brandMain, marginBottom: 2 },
  addressDetail: { fontSize: 9, color: "#334155", lineHeight: 1.5 },
  emailText: { color: C.accent },

  // ── SLIP INFO SECTION ──
  infoContainer: { marginBottom: 20, borderWidth: 1, borderColor: "#e5e7eb", borderRadius: 6, overflow: "hidden" },
  infoRow: { flexDirection: "row", alignItems: "stretch", backgroundColor: "#ffffff", borderBottomWidth: 1, borderBottomColor: "#f0f0f0" },
  infoRowLast: { borderBottomWidth: 0 },
  infoTd: { paddingVertical: 8, paddingHorizontal: 12, fontSize: 9, color: "#334155" },
  colLabel: { width: "30%", backgroundColor: C.accentSurface, color: C.brandMain, fontFamily: "Roboto", fontWeight: 700, borderRightWidth: 1, borderRightColor: C.accentBorder },
  colValue: { width: "70%", fontFamily: "Roboto", fontWeight: 500, color: C.brandMain },

  // ── TOTALS ──
  summaryContainer: { flexDirection: "row", justifyContent: "flex-end", marginTop: 14 },
  totalsTable: { width: 195 },
  totalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 4, paddingHorizontal: 4 },
  totalRowDivider: { borderBottomWidth: 1, borderBottomColor: C.accent },
  totalLbl: { color: C.light, fontSize: 8.5 },
  totalVal: { color: C.brandMain, fontSize: 8.5 },
  balanceRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 5, paddingHorizontal: 4, marginTop: 2 },
  balanceLbl: { color: C.brandMain, fontFamily: "Roboto", fontWeight: 700, fontSize: 9.5, textTransform: "uppercase" },
  balanceVal: { color: C.accent, fontFamily: "Roboto", fontWeight: 700, fontSize: 10 },

  // ── FOOTER ──
  footer: { position: "absolute", bottom: 22, left: 40, right: 40 },
  footerInner: { paddingTop: 10, borderTopWidth: 1.5, borderTopColor: C.accent, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  footerSection: { flexDirection: "row", alignItems: "center", flex: 1.2 },
  footerSectionCenter: { flexDirection: "row", alignItems: "center", justifyContent: "center", flex: 1.2 },
  footerSectionRight: { flexDirection: "row", alignItems: "center", justifyContent: "flex-end", flex: 1.6 },
  footerDivider: { width: 1, height: 22, backgroundColor: "#e2e8f0", marginHorizontal: 8 },
  footerText: { fontSize: 7.6, fontFamily: "Roboto", fontWeight: 400, color: "#334155", lineHeight: 1.35 },
  footerTag: { fontFamily: "Roboto", fontWeight: 700, color: C.accent, fontSize: 7.4 },
  footerIcon: { width: 11, height: 11, marginRight: 6 },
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
    secondaryAddress: dynamicCompany?.secondaryAddress,
    contact: dynamicCompany?.contactNumber,
    secondaryContact: dynamicCompany?.secondaryContactNumber,
    email: dynamicCompany?.email,
    website: dynamicCompany?.website,
  };

  const currency = dynamicCompany?.defaultCurrency || "PKR";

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
            <View style={styles.docTitleBar} />
            <Text style={styles.docSubtitle}>{company.name || "Quotly"}</Text>
            {data.refInvoiceNumber ? (
              <View style={styles.refInvoiceLine}>
                <Text style={styles.refInvoiceLbl}>Ref. Invoice:</Text>
                <Text style={styles.refInvoiceVal}>{data.refInvoiceNumber}</Text>
              </View>
            ) : null}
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
          <View style={[styles.infoRow, data.paymentPurpose ? {} : styles.infoRowLast]} wrap={false}>
            <Text style={[styles.infoTd, styles.colLabel]}>Payment Mode</Text>
            <Text style={[styles.infoTd, styles.colValue]}>{data.paymentMode || "N/A"}</Text>
          </View>
          {data.paymentPurpose ? (
            <View style={[styles.infoRow, styles.infoRowLast]} wrap={false}>
              <Text style={[styles.infoTd, styles.colLabel]}>Payment Purpose</Text>
              <Text style={[styles.infoTd, styles.colValue]}>{data.paymentPurpose}</Text>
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
            {/* Contact Column */}
            <View style={styles.footerSection}>
              <Svg viewBox="0 0 24 24" style={styles.footerIcon}>
                <Path fill="#F95F07" d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </Svg>
              <View>
                {company.contact ? (
                  <Text style={styles.footerText}>
                    {company.secondaryContact ? <Text style={styles.footerTag}>UAE: </Text> : null}
                    {company.contact}
                  </Text>
                ) : null}
                {company.secondaryContact ? (
                  <Text style={styles.footerText}>
                    <Text style={styles.footerTag}>PK: </Text>
                    {company.secondaryContact}
                  </Text>
                ) : null}
              </View>
            </View>

            <View style={styles.footerDivider} />

            {/* Email Column */}
            <View style={styles.footerSectionCenter}>
              <Svg viewBox="0 0 24 24" style={styles.footerIcon}>
                <Path fill="none" stroke="#F95F07" strokeWidth="1.8" d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />
                <Path fill="none" stroke="#F95F07" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="m3 6 9 7 9-7" />
              </Svg>
              <View>
                {company.email ? <Text style={styles.footerText}>{company.email}</Text> : null}
                {company.website ? <Text style={styles.footerText}>{company.website}</Text> : null}
              </View>
            </View>

            <View style={styles.footerDivider} />

            {/* Address Column */}
            <View style={styles.footerSectionRight}>
              <Svg viewBox="0 0 24 24" style={styles.footerIcon}>
                <Path fill="#F95F07" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
              </Svg>
              <View>
                {company.address ? (
                  <Text style={styles.footerText}>
                    {company.secondaryAddress ? <Text style={styles.footerTag}>UAE: </Text> : null}
                    {company.address}
                  </Text>
                ) : null}
                {company.secondaryAddress ? (
                  <Text style={styles.footerText}>
                    <Text style={styles.footerTag}>PK: </Text>
                    {company.secondaryAddress}
                  </Text>
                ) : null}
              </View>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
};

export default PaymentSlipPDF;
