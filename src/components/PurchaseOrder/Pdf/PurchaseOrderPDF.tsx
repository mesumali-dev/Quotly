import React from "react";
import { Document, Page, Text, View, StyleSheet, Font, Svg, Path } from "@react-pdf/renderer";
import PdfLogo from "@/components/common/pdf/PdfLogo";
import type { PurchaseOrderPDFProps } from "@/types/purchaseOrderTypes";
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

const C = {
  brandMain: "#1c1c1c",
  accent: "#b8862d",
  text: "#334155",
  light: "#64748B",
  border: "#E2E8F0",
  surface: "#F8FAFC",
};

const styles = StyleSheet.create({
  page: { paddingTop: 20, paddingHorizontal: 40, paddingBottom: 70, fontFamily: "Roboto", fontSize: 10, color: C.text, backgroundColor: "#fff", lineHeight: 1.5 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", paddingBottom: 14, borderBottomWidth: 1.5, borderBottomColor: "#ce9f4f", marginBottom: 18 },
  logoContainer: { justifyContent: "center" },
  headerMeta: { alignItems: "flex-end", marginBottom: 10 },
  docTitle: { fontSize: 24, fontFamily: "Arimo", fontWeight: 700, color: "#0f172a", textAlign: "right", lineHeight: 1, letterSpacing: 0.5 },
  docTitleBar: { width: 140, height: 1.8, backgroundColor: "#ce9f4f", marginTop: 4, marginBottom: 6 },
  docSubtitle: { fontSize: 8.5, color: "#475569", fontFamily: "Roboto", fontWeight: 500, textTransform: "uppercase", letterSpacing: 1.5, textAlign: "right", lineHeight: 1.2 },

  metaBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingBottom: 9, paddingTop: -9, borderBottomWidth: 0.8, borderBottomColor: "#e5e7eb", marginBottom: 18 },
  metaRight: { flexDirection: "row" },
  metaBox: { flexDirection: "row", alignItems: "baseline", marginLeft: 24 },
  metaBoxMain: { flexDirection: "row", alignItems: "baseline" },
  metaLbl: { fontSize: 9, color: "#374151", fontFamily: "Roboto", fontWeight: 400, marginRight: 4 },
  metaVal: { fontSize: 9, color: "#0f172a", fontFamily: "Roboto", fontWeight: 500 },

  // ── ADDRESS SECTION ──
  addressSection: { flexDirection: "row", marginBottom: 20, paddingVertical: 4 },
  addressBlock: { flex: 1, paddingRight: 12 },
  addressBlockTo: { flex: 1, paddingLeft: 18, borderLeftWidth: 1.2, borderLeftColor: "#b8862d" },
  addressTitle: { fontSize: 9, fontFamily: "Roboto", fontWeight: 700, textTransform: "uppercase", color: "#b8862d", marginBottom: 4, letterSpacing: 0.6 },
  addressName: { fontSize: 11, fontFamily: "Roboto", fontWeight: 700, color: "#0f172a", marginBottom: 2 },
  addressDetail: { fontSize: 9, color: "#334155", lineHeight: 1.5 },
  emailText: { color: "#b8862d" },

  // ── ITEMS TABLE ──
  tableContainer: { marginBottom: 20, borderWidth: 1, borderColor: "#e5e7eb", borderRadius: 6, overflow: "hidden" },
  tableHeaderRow: { flexDirection: "row", alignItems: "stretch", backgroundColor: "#f1e7d3" },
  thCol: { justifyContent: "center", alignItems: "center", paddingVertical: 7.5, paddingHorizontal: 4, borderRightWidth: 1, borderRightColor: "#decbbf" },
  thColItem: { justifyContent: "center", paddingVertical: 7.5, paddingLeft: 14, paddingRight: 4, borderRightWidth: 1, borderRightColor: "#decbbf" },
  thColLast: { justifyContent: "center", alignItems: "center", paddingVertical: 7.5, paddingHorizontal: 4 },
  thText: { color: "#18181b", fontFamily: "Roboto", fontWeight: 700, fontSize: 9, textTransform: "uppercase", letterSpacing: 0.6, textAlign: "center", lineHeight: 1 },
  thTextLeft: { color: "#18181b", fontFamily: "Roboto", fontWeight: 700, fontSize: 9, textTransform: "uppercase", letterSpacing: 0.6, textAlign: "left", lineHeight: 1 },

  colNum: { width: "7%" },
  colItem: { width: "47%" },
  colRate: { width: "16%" },
  colQty: { width: "12%" },
  colAmt: { width: "18%" },

  tableRow: { flexDirection: "row", alignItems: "stretch", backgroundColor: "#ffffff", borderBottomWidth: 1, borderBottomColor: "#f0f0f0" },
  tableRowLast: { borderBottomWidth: 0 },
  tdCol: { justifyContent: "center", paddingVertical: 8.5, paddingHorizontal: 4, borderRightWidth: 1, borderRightColor: "#f0f0f0" },
  tdColLast: { justifyContent: "center", paddingVertical: 8.5, paddingHorizontal: 4 },
  tdItemCol: { justifyContent: "center", paddingVertical: 8.5, paddingHorizontal: 14, borderRightWidth: 1, borderRightColor: "#f0f0f0" },

  rowNum: { color: "#475569", fontSize: 9, fontFamily: "Roboto", fontWeight: 400, textAlign: "center" },
  itemTitle: { color: "#0f172a", fontSize: 9, fontFamily: "Roboto", fontWeight: 500, lineHeight: 1.2 },
  itemDesc: { color: "#374151", fontSize: 8.5, fontFamily: "Roboto", fontWeight: 400, lineHeight: 1.4, marginTop: 2 },
  qtyText: { color: "#475569", fontSize: 9, fontFamily: "Roboto", fontWeight: 500, textAlign: "center" },
  priceText: { color: "#334155", fontSize: 9, fontFamily: "Roboto", fontWeight: 500, textAlign: "center" },
  totalText: { color: "#0f172a", fontSize: 9, fontFamily: "Roboto", fontWeight: 500, textAlign: "center" },

  // ── TOTALS ──
  summaryContainer: { flexDirection: "row", justifyContent: "flex-end", marginTop: 14 },
  totalsTable: { width: 195 },
  totalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 4, paddingHorizontal: 4 },
  totalRowDivider: { borderBottomWidth: 1, borderBottomColor: "#b8862d" },
  totalLbl: { color: C.light, fontSize: 8.5 },
  totalVal: { color: C.brandMain, fontSize: 8.5 },
  balanceRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 5, paddingHorizontal: 4, marginTop: 2 },
  balanceLbl: { color: C.brandMain, fontFamily: "Roboto", fontWeight: 700, fontSize: 9.5, textTransform: "uppercase" },
  balanceVal: { color: "#b8862d", fontFamily: "Roboto", fontWeight: 700, fontSize: 10 },

  // ── TERMS / RICH CONTENT ──
  richContent: { marginTop: 12, paddingTop: 0 },
  termsTitle: { fontFamily: "Roboto", fontWeight: 700, color: "#b8862d", marginBottom: 2.5, fontSize: 10, textTransform: "uppercase", letterSpacing: 0.6 },
  termsText: { fontSize: 8.5, color: "#334155", lineHeight: 1.4 },

  // ── FOOTER ──
  footer: { position: "absolute", bottom: 22, left: 40, right: 40 },
  footerInner: { paddingTop: 10, borderTopWidth: 1.5, borderTopColor: "#b8862d", flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  footerSection: { flexDirection: "row", alignItems: "center", flex: 1.2 },
  footerSectionCenter: { flexDirection: "row", alignItems: "center", justifyContent: "center", flex: 1.2 },
  footerSectionRight: { flexDirection: "row", alignItems: "center", justifyContent: "flex-end", flex: 1.6 },
  footerDivider: { width: 1, height: 22, backgroundColor: "#e2e8f0", marginHorizontal: 8 },
  footerText: { fontSize: 7.6, fontFamily: "Roboto", fontWeight: 400, color: "#334155", lineHeight: 1.35 },
  footerTag: { fontFamily: "Roboto", fontWeight: 700, color: "#b8862d", fontSize: 7.4 },
  footerIcon: { width: 11, height: 11, marginRight: 6 },
});

const formatDate = (d?: string) => {
  if (!d) return "";
  const dt = new Date(d);
  return isNaN(dt.getTime()) ? d : dt.toLocaleDateString();
};

const fmtNum = (val: number | string | undefined | null): string => {
  if (val === undefined || val === null || val === "") return "0.00";
  const n = Number(val);
  return isNaN(n) ? "0.00" : n.toFixed(2);
};

export default function PurchaseOrderPDF({ data, company: dynamicCompany }: PurchaseOrderPDFProps) {
  const company = {
    name: dynamicCompany?.companyName || "AL JABAL TECHNICAL SERVICES",
    address: dynamicCompany?.address,
    secondaryAddress: dynamicCompany?.secondaryAddress,
    contact: dynamicCompany?.contactNumber,
    secondaryContact: dynamicCompany?.secondaryContactNumber,
    email: dynamicCompany?.email,
    website: dynamicCompany?.website,
  };

  const currency = data.currency || "AED";

  return (
    <Document>
      <Page size="A4" style={styles.page} wrap>
        {/* <======< Header >======> */}
        <View style={styles.headerRow}>
          <View style={styles.logoContainer}>
            <PdfLogo />
          </View>
          <View style={styles.headerMeta}>
            <Text style={styles.docTitle}>PURCHASE ORDER</Text>
            <View style={styles.docTitleBar} />
            <Text style={styles.docSubtitle}>{data.poHeading || "PURCHASE ORDER"}</Text>
          </View>
        </View>

        {/* <======< Meta Bar >======> */}
        <View style={styles.metaBar}>
          <View style={styles.metaBoxMain}>
            <Text style={styles.metaLbl}>PO Number:</Text>
            <Text style={styles.metaVal}>{data.poNumber}</Text>
          </View>
          <View style={styles.metaRight}>
            {data.issueDate ? (
              <View style={styles.metaBox}>
                <Text style={styles.metaLbl}>Date:</Text>
                <Text style={styles.metaVal}>{formatDate(data.issueDate)}</Text>
              </View>
            ) : null}
            {data.deliveryDate ? (
              <View style={styles.metaBox}>
                <Text style={styles.metaLbl}>Expected Delivery:</Text>
                <Text style={styles.metaVal}>{formatDate(data.deliveryDate)}</Text>
              </View>
            ) : null}
            <View style={styles.metaBox}>
              <Text style={styles.metaLbl}>Status:</Text>
              <Text
                style={[
                  styles.metaVal,
                  {
                    color:
                      data.status === "Approved"
                        ? "#16a34a"
                        : data.status === "Received"
                        ? "#2563eb"
                        : data.status === "Cancelled"
                        ? "#dc2626"
                        : "#d97706",
                  },
                ]}
              >
                {data.status}
              </Text>
            </View>
          </View>
        </View>

        {/* <======< Addresses Section >======> */}
        <View style={styles.addressSection} wrap={false}>
          {/* Buyer (AL Jabal) */}
          <View style={styles.addressBlock}>
            <Text style={styles.addressTitle}>Buyer / Deliver To</Text>
            <Text style={styles.addressName}>{company.name}</Text>
            {company.address ? <Text style={styles.addressDetail}>{company.address}</Text> : null}
            {company.secondaryAddress ? <Text style={styles.addressDetail}>{company.secondaryAddress}</Text> : null}
            {company.email ? <Text style={[styles.addressDetail, styles.emailText]}>{company.email}</Text> : null}
            {company.contact ? <Text style={styles.addressDetail}>{company.contact}</Text> : null}
          </View>

          {/* Vendor */}
          <View style={styles.addressBlockTo}>
            <Text style={styles.addressTitle}>Vendor / Supplier</Text>
            <Text style={styles.addressName}>{data.vendor.name}</Text>
            {data.vendor.company ? <Text style={styles.addressDetail}>{data.vendor.company}</Text> : null}
            {data.vendor.address ? <Text style={styles.addressDetail}>{data.vendor.address}</Text> : null}
            {data.vendor.trn ? <Text style={styles.addressDetail}>TRN: {data.vendor.trn}</Text> : null}
            {data.vendor.contact ? <Text style={styles.addressDetail}>{data.vendor.contact}</Text> : null}
            {data.vendor.email ? <Text style={styles.addressDetail}>{data.vendor.email}</Text> : null}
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
            <View style={[styles.thCol, styles.colRate]}>
              <Text style={styles.thText}>RATE ({currency})</Text>
            </View>
            <View style={[styles.thCol, styles.colQty]}>
              <Text style={styles.thText}>QTY</Text>
            </View>
            <View style={[styles.thColLast, styles.colAmt]}>
              <Text style={styles.thText}>AMOUNT ({currency})</Text>
            </View>
          </View>

          {/* Rows */}
          {data.items.map((it, idx) => {
            const isLast = idx === data.items.length - 1;
            return (
              <View
                key={it._key || idx}
                style={[styles.tableRow, isLast ? styles.tableRowLast : {}]}
                wrap={false}
              >
                <View style={[styles.tdCol, styles.colNum]}>
                  <Text style={styles.rowNum}>{idx + 1}</Text>
                </View>
                <View style={[styles.tdItemCol, styles.colItem]}>
                  <Text style={styles.itemTitle}>{it.itemName}</Text>
                  {it.itemDescription ? <Text style={styles.itemDesc}>{it.itemDescription}</Text> : null}
                </View>
                <View style={[styles.tdCol, styles.colRate]}>
                  <Text style={styles.priceText}>{fmtNum(it.itemRate)}</Text>
                </View>
                <View style={[styles.tdCol, styles.colQty]}>
                  <Text style={styles.qtyText}>{it.itemQty}</Text>
                </View>
                <View style={[styles.tdColLast, styles.colAmt]}>
                  <Text style={styles.totalText}>{fmtNum(it.itemAmount)}</Text>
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
              <Text style={styles.totalVal}>
                {fmtNum(data.totals?.subTotal)} {currency}
              </Text>
            </View>
            {data.vat?.isApplied && (
              <View style={[styles.totalRow, styles.totalRowDivider]}>
                <Text style={styles.totalLbl}>VAT ({data.vat.percentage || 5}%)</Text>
                <Text style={styles.totalVal}>
                  {fmtNum(data.vat?.vatAmount)} {currency}
                </Text>
              </View>
            )}
            <View style={styles.balanceRow}>
              <Text style={styles.balanceLbl}>TOTAL AMOUNT</Text>
              <Text style={styles.balanceVal}>
                {fmtNum(data.totals?.grandTotal)} {currency}
              </Text>
            </View>
          </View>
        </View>

        {/* <======< Terms & Conditions >======> */}
        {data.poConditions ? (
          <View style={styles.richContent} wrap={false}>
            <Text style={styles.termsTitle}>Terms & Delivery Conditions</Text>
            <Text style={styles.termsText}>{renderRichText(data.poConditions)}</Text>
          </View>
        ) : null}

        {/* <======< Footer >======> */}
        <View fixed style={styles.footer}>
          <View style={styles.footerInner}>
            {/* Phone Column */}
            <View style={styles.footerSection}>
              <Svg viewBox="0 0 24 24" style={styles.footerIcon}>
                <Path fill="#b8862d" d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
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
                <Path fill="none" stroke="#b8862d" strokeWidth="1.8" d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />
                <Path fill="none" stroke="#b8862d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="m3 6 9 7 9-7" />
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
                <Path fill="#b8862d" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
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
}
