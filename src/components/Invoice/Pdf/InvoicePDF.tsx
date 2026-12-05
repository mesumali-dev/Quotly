import React from "react";
import { Document, Page, Text, View, StyleSheet, Font, Svg, Path } from "@react-pdf/renderer";
import PdfLogo from "@/components/common/pdf/PdfLogo";
import { InvoicePDFProps } from "@/types/invoiceTypes";
import { renderRichText } from "@/utils/pdfRichText";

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
  refQuoteLine: { marginTop: 3, textAlign: "right", flexDirection: "row", alignItems: "baseline" },
  refQuoteLbl: { fontSize: 8.5, color: "#64748b", fontFamily: "Roboto", fontWeight: 400 },
  refQuoteVal: { fontSize: 8.5, color: C.brandMain, fontFamily: "Roboto", fontWeight: 700, marginLeft: 3 },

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

  // ── ITEMS TABLE ──
  tableContainer: { marginBottom: 20, borderWidth: 1, borderColor: "#e5e7eb", borderRadius: 6, overflow: "hidden" },
  tableHeaderRow: { flexDirection: "row", alignItems: "stretch", backgroundColor: C.accentSurface },
  accentDivider: { height: 1.5, backgroundColor: C.accent, width: "100%" },
  thCol: { justifyContent: "center", alignItems: "center", paddingVertical: 7, paddingHorizontal: 4, borderRightWidth: 1, borderRightColor: C.accentBorder },
  thColItem: { justifyContent: "center", paddingVertical: 7, paddingLeft: 14, paddingRight: 4, borderRightWidth: 1, borderRightColor: C.accentBorder },
  thColLast: { justifyContent: "center", alignItems: "center", paddingVertical: 7, paddingHorizontal: 4 },
  thText: { color: C.brandMain, fontFamily: "Roboto", fontWeight: 700, fontSize: 9, textTransform: "uppercase", letterSpacing: 0.6, textAlign: "center", lineHeight: 1 },
  thTextLeft: { color: C.brandMain, fontFamily: "Roboto", fontWeight: 700, fontSize: 9, textTransform: "uppercase", letterSpacing: 0.6, textAlign: "left", lineHeight: 1 },
  tableRow: { flexDirection: "row", alignItems: "stretch", backgroundColor: "#ffffff", borderBottomWidth: 1, borderBottomColor: "#f0f0f0" },
  tableRowLast: { borderBottomWidth: 0 },
  tdCol: { justifyContent: "center", paddingVertical: 9.5, paddingHorizontal: 4, borderRightWidth: 1, borderRightColor: "#f0f0f0" },
  tdColLast: { justifyContent: "center", paddingVertical: 9.5, paddingHorizontal: 4 },
  tdItemCol: { justifyContent: "center", paddingVertical: 9.5, paddingHorizontal: 14, borderRightWidth: 1, borderRightColor: "#f0f0f0" },
  colNum: { width: "7%" },
  colItem: { width: "49%" },
  colQty: { width: "11%" },
  colRate: { width: "16%" },
  colAmount: { width: "17%" },
  rowNum: { color: "#475569", fontSize: 9, fontFamily: "Roboto", fontWeight: 400, textAlign: "center" },
  qtyText: { color: "#475569", fontSize: 9, fontFamily: "Roboto", fontWeight: 500, textAlign: "center" },
  priceText: { color: "#334155", fontSize: 9, fontFamily: "Roboto", fontWeight: 500, textAlign: "center" },
  totalText: { color: C.brandMain, fontSize: 9, fontFamily: "Roboto", fontWeight: 500, textAlign: "center" },
  itemTitle: { color: C.brandMain, fontSize: 9, fontFamily: "Roboto", fontWeight: 500, lineHeight: 1.2 },
  itemDesc: { color: "#374151", fontSize: 9, fontFamily: "Roboto", fontWeight: 400, lineHeight: 1.4, marginTop: 1.5 },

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

  // ── TERMS / RICH CONTENT ──
  richContent: { marginTop: 18, paddingTop: 4 },
  termsTitle: { fontFamily: "Roboto", fontWeight: 700, color: C.accent, marginBottom: 4, fontSize: 10 },
  termsText: { fontSize: 9, color: C.text, lineHeight: 1.6 },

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

const InvoicePDF = ({ data, company: dynamicCompany, slips, totalReceived }: InvoicePDFProps) => {
  const company = {
    name: dynamicCompany?.companyName,
    address: dynamicCompany?.address,
    secondaryAddress: dynamicCompany?.secondaryAddress,
    contact: dynamicCompany?.contactNumber,
    secondaryContact: dynamicCompany?.secondaryContactNumber,
    email: dynamicCompany?.email,
    website: dynamicCompany?.website,
  };

  const calculatedReceived = Array.isArray(slips)
    ? slips
        .filter((s: Record<string, unknown>) => s.invoiceId === data._id || s.refInvoiceNumber === data.invoiceNumber)
        .reduce((sum: number, s: Record<string, unknown>) => sum + (Number(s.lastReceived) || 0), 0)
    : 0;

  const totalReceivedAmount = totalReceived ?? data.totalReceived ?? data.receivedAmount ?? calculatedReceived;
  const pendingAmount = Math.max(0, data.totals.grandTotal - totalReceivedAmount);


  const currency = data.currency || "PKR";
  const lastIndex = data.items.length - 1;

  const rawHeading = data.invoiceHeading?.trim() || "";
  const formattedHeading = rawHeading
    ? rawHeading.toUpperCase().startsWith("FOR ")
      ? rawHeading.toUpperCase()
      : `FOR ${rawHeading.toUpperCase()}`
    : "";

  return (
    <Document>
      <Page size="A4" style={styles.page} wrap>
        {/* <======< Header >======> */}
        <View style={styles.headerRow}>
          <View style={styles.logoContainer}>
            <PdfLogo />
          </View>
          <View style={styles.headerMeta}>
            <Text style={styles.docTitle}>INVOICE</Text>
            <View style={styles.docTitleBar} />
            {formattedHeading ? <Text style={styles.docSubtitle}>{formattedHeading}</Text> : null}
            {data.relatedQuotation ? (
              <View style={styles.refQuoteLine}>
                <Text style={styles.refQuoteLbl}>Ref Quote:</Text>
                <Text style={styles.refQuoteVal}>{data.relatedQuotation}</Text>
              </View>
            ) : null}
          </View>
        </View>

        {/* <======< Meta Bar >======> */}
        <View style={styles.metaBar}>
          <View style={styles.metaBoxMain}>
            <Text style={styles.metaLbl}>Invoice No:</Text>
            <Text style={styles.metaVal}>{data.invoiceNumber}</Text>
          </View>
          <View style={styles.metaRight}>
            {data.issueDate ? (
              <View style={styles.metaBox}>
                <Text style={styles.metaLbl}>Issue Date:</Text>
                <Text style={styles.metaVal}>{formatDate(data.issueDate)}</Text>
              </View>
            ) : null}
            {data.validTill ? (
              <View style={styles.metaBox}>
                <Text style={styles.metaLbl}>Due Date:</Text>
                <Text style={styles.metaVal}>{formatDate(data.validTill)}</Text>
              </View>
            ) : null}
          </View>
        </View>

        {/* <======< Addresses >======> */}
        <View style={styles.addressSection} wrap={false}>
          <View style={styles.addressBlock}>
            <Text style={styles.addressTitle}>Billed From</Text>
            <Text style={styles.addressName}>{company.name}</Text>
            {company.address ? (
              <Text style={styles.addressDetail}>
                {company.secondaryAddress ? <Text style={styles.footerTag}>UAE: </Text> : null}
                {company.address}
              </Text>
            ) : null}
            {company.secondaryAddress ? (
              <Text style={styles.addressDetail}>
                <Text style={styles.footerTag}>PK: </Text>
                {company.secondaryAddress}
              </Text>
            ) : null}
            {company.email ? <Text style={[styles.addressDetail, styles.emailText]}>{company.email}</Text> : null}
            {company.contact ? (
              <Text style={styles.addressDetail}>
                {company.secondaryContact ? <Text style={styles.footerTag}>UAE: </Text> : null}
                {company.contact}
              </Text>
            ) : null}
            {company.secondaryContact ? (
              <Text style={styles.addressDetail}>
                <Text style={styles.footerTag}>PK: </Text>
                {company.secondaryContact}
              </Text>
            ) : null}
          </View>
          <View style={styles.addressBlockTo}>
            <Text style={styles.addressTitle}>Billed To</Text>
            <Text style={styles.addressName}>{data.client.name}</Text>
            {data.client.company ? <Text style={styles.addressDetail}>{data.client.company}</Text> : null}
            {data.client.address ? <Text style={styles.addressDetail}>{data.client.address}</Text> : null}
            {data.client.contact ? <Text style={styles.addressDetail}>{data.client.contact}</Text> : null}
            {data.client.email?.trim() ? <Text style={styles.addressDetail}>{data.client.email.trim()}</Text> : null}
          </View>
        </View>

        {/* <======< Items Table >======> */}
        <View style={styles.tableContainer} wrap>
          {/* Header */}
          <View style={styles.tableHeaderRow}>
            <View style={[styles.thCol, styles.colNum]}>
              <Text style={styles.thText}>#</Text>
            </View>
            <View style={[styles.thColItem, styles.colItem]}>
              <Text style={styles.thTextLeft}>ITEM / DESCRIPTION</Text>
            </View>
            <View style={[styles.thCol, styles.colQty]}>
              <Text style={styles.thText}>QTY</Text>
            </View>
            <View style={[styles.thCol, styles.colRate]}>
              <Text style={styles.thText}>PRICE</Text>
            </View>
            <View style={[styles.thColLast, styles.colAmount]}>
              <Text style={styles.thText}>TOTAL</Text>
            </View>
          </View>
          {/* Accent Divider Bar */}
          <View style={styles.accentDivider} />
          {/* Rows */}
          {data.items.map((item, i) => {
            const isLast = i === lastIndex;
            const rowStyle = [styles.tableRow, isLast ? styles.tableRowLast : {}];

            const explicitDesc = item.itemDescription;
            let title = item.itemName || "";
            let description = explicitDesc || "";

            if (!description && title.includes("\n")) {
              const lines = title.split("\n").map((l) => l.trim()).filter(Boolean);
              title = lines[0] || "";
              description = lines.slice(1).join("\n");
            }

            const formattedRate = `${Number(item.itemRate || 0).toLocaleString("en-US")} ${currency}`;
            const formattedAmount = `${Number(item.itemAmount || 0).toLocaleString("en-US")} ${currency}`;

            return (
              <View style={rowStyle} key={item._key || i} wrap={false}>
                <View style={[styles.tdCol, styles.colNum]}>
                  <Text style={styles.rowNum}>{i + 1}</Text>
                </View>
                <View style={[styles.tdItemCol, styles.colItem]}>
                  <Text style={styles.itemTitle}>{title}</Text>
                  {description ? <Text style={styles.itemDesc}>{description}</Text> : null}
                </View>
                <View style={[styles.tdCol, styles.colQty]}>
                  <Text style={styles.qtyText}>{item.itemQty}</Text>
                </View>
                <View style={[styles.tdCol, styles.colRate]}>
                  <Text style={styles.priceText}>{formattedRate}</Text>
                </View>
                <View style={[styles.tdColLast, styles.colAmount]}>
                  <Text style={styles.totalText}>{formattedAmount}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* <======< Totals >======> */}
        <View style={styles.summaryContainer} wrap={false}>
          <View style={styles.totalsTable}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLbl}>Subtotal</Text>
              <Text style={styles.totalVal}>{Math.round(data.totals.subTotal).toLocaleString()} {currency}</Text>
            </View>
            {data.vat?.isApplied && (Number(data.vat.vatAmount) > 0 || Number(data.vat.percentage) > 0) ? (
              <View style={[styles.totalRow, styles.totalRowDivider]}>
                <Text style={styles.totalLbl}>VAT ({Number(data.vat.percentage) || 0}%)</Text>
                <Text style={styles.totalVal}>{Math.round(Number(data.vat.vatAmount) || 0).toLocaleString()} {currency}</Text>
              </View>
            ) : null}
            {data.tax?.isApplied && (Number(data.tax.taxAmount) > 0 || Number(data.tax.percentage) > 0) ? (
              <View style={[styles.totalRow, styles.totalRowDivider]}>
                <Text style={styles.totalLbl}>Tax ({Number(data.tax.percentage) || 0}%)</Text>
                <Text style={styles.totalVal}>{Math.round(Number(data.tax.taxAmount) || 0).toLocaleString()} {currency}</Text>
              </View>
            ) : null}
            <View style={totalReceivedAmount > 0 ? styles.totalRow : styles.balanceRow}>
              <Text style={totalReceivedAmount > 0 ? styles.totalLbl : styles.balanceLbl}>TOTAL AMOUNT</Text>
              <Text style={totalReceivedAmount > 0 ? styles.totalVal : styles.balanceVal}>{Math.round(data.totals.grandTotal).toLocaleString()} {currency}</Text>
            </View>
            {totalReceivedAmount > 0 ? (
              <>
                <View style={styles.totalRow}>
                  <Text style={styles.totalLbl}>Total Received</Text>
                  <Text style={styles.totalVal}>{Math.round(totalReceivedAmount).toLocaleString()} {currency}</Text>
                </View>
                <View style={styles.balanceRow}>
                  <Text style={styles.balanceLbl}>BALANCE DUE</Text>
                  <Text style={styles.balanceVal}>{Math.round(pendingAmount).toLocaleString()} {currency}</Text>
                </View>
              </>
            ) : null}
          </View>
        </View>

        {/* <======< Terms >======> */}
        {data.invoiceConditions ? (
          <View style={styles.richContent} wrap={false}>
            <Text style={styles.termsTitle}>Terms & Conditions</Text>
            <Text style={styles.termsText}>{renderRichText(data.invoiceConditions)}</Text>
          </View>
        ) : null}

        {/* <======< Footer >======> */}
        <View fixed style={styles.footer}>
          <View style={styles.footerInner}>
            {/* Phone Column */}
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

export default InvoicePDF;
