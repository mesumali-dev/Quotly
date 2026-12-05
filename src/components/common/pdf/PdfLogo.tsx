import React from "react";
import { View, Image, StyleSheet } from "@react-pdf/renderer";

const isBrowser = typeof window !== "undefined";

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
  },
  logo: {
    width: 148,
    height: 37,
    objectFit: "contain",
  },
});

// <======< PdfLogo Component >======>
export default function PdfLogo() {
  const logoSrc = isBrowser ? `${window.location.origin}/logo.svg` : "public/logo.svg";

  return (
    <View style={styles.container}>
      <Image src={logoSrc} style={styles.logo} />
    </View>
  );
}
