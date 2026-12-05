import React from "react";
import { Text, Link } from "@react-pdf/renderer";

type InlineStyle = {
  fontFamily: string;
  fontSize: number;
  color: string;
  textDecoration?: "underline" | "line-through" | "none";
  textAlign?: "left" | "center" | "right" | "justify";
};

const BASE: InlineStyle = {
  fontFamily: "Helvetica",
  fontSize: 8.5,
  color: "#334155",
};

const HEADING: InlineStyle = {
  fontFamily: "Helvetica-Bold",
  fontSize: 10.5,
  color: "#1c1c1c",
};

const decodeEntities = (s: string): string =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&[a-z0-9#]+;/gi, " ");

// Parse a tag into { name, isClosing, attrs }
const parseTag = (raw: string) => {
  const isClosing = raw.startsWith("</");
  const inner = raw.replace(/^<\/?|\/?>$/g, "").trim();
  const spaceIdx = inner.search(/\s/);
  const name = (spaceIdx === -1 ? inner : inner.slice(0, spaceIdx)).toLowerCase();
  const attrString = spaceIdx === -1 ? "" : inner.slice(spaceIdx + 1);
  return { name, isClosing, attrString };
};

// Extract inline style declarations from an attribute string
const parseStyle = (attrString: string): Record<string, string> => {
  const styleMatch = attrString.match(/style\s*=\s*"([^"]*)"|style\s*=\s*'([^']*)'/i);
  if (!styleMatch) return {};
  const styleStr = styleMatch[1] || styleMatch[2] || "";
  const out: Record<string, string> = {};
  styleStr.split(";").forEach((decl) => {
    const [k, ...rest] = decl.split(":");
    if (!k || rest.length === 0) return;
    out[k.trim().toLowerCase()] = rest.join(":").trim().toLowerCase();
  });
  return out;
};

// Given current style and a tag, derive the next style (for opening tags)
function applyOpenTag(current: InlineStyle, name: string, attrString: string): InlineStyle {
  const next: InlineStyle = { ...current };
  const styles = parseStyle(attrString);

  if (name === "b" || name === "strong") {
    next.fontFamily = current.fontFamily === "Helvetica-Oblique" ? "Helvetica-BoldOblique" : "Helvetica-Bold";
  } else if (name === "i" || name === "em") {
    next.fontFamily = current.fontFamily === "Helvetica-Bold" ? "Helvetica-BoldOblique" : "Helvetica-Oblique";
  } else if (name === "u") {
    next.textDecoration = "underline";
  } else if (name === "s" || name === "strike" || name === "del") {
    next.textDecoration = "line-through";
  } else if (name === "h1" || name === "h2" || name === "h3" || name === "h4" || name === "h5" || name === "h6") {
    next.fontFamily = "Helvetica-Bold";
    next.fontSize = name === "h1" ? 10 : name === "h2" ? 9.5 : name === "h3" ? 9.5 : 9;
    next.color = HEADING.color;
  }

  // Inline style overrides (from <span>, <p>, <div>, etc.)
  const fw = styles["font-weight"];
  if (fw === "bold" || fw === "bolder" || (fw && Number(fw) >= 600)) {
    next.fontFamily = next.fontFamily.includes("Oblique") ? "Helvetica-BoldOblique" : "Helvetica-Bold";
  } else if (fw === "normal" || fw === "400") {
    next.fontFamily = next.fontFamily.includes("Oblique") ? "Helvetica-Oblique" : "Helvetica";
  }

  const fs = styles["font-style"];
  if (fs === "italic" || fs === "oblique") {
    next.fontFamily = next.fontFamily.includes("Bold") ? "Helvetica-BoldOblique" : "Helvetica-Oblique";
  }

  const td = styles["text-decoration"] || styles["text-decoration-line"];
  if (td) {
    if (td.includes("underline")) next.textDecoration = "underline";
    else if (td.includes("line-through")) next.textDecoration = "line-through";
  }

  const ta = styles["text-align"];
  if (ta === "left" || ta === "center" || ta === "right" || ta === "justify") {
    next.textAlign = ta;
  }

  const col = styles["color"];
  if (col) next.color = col;

  return next;
}

export const renderRichText = (html: string): React.ReactNode[] => {
  if (!html) return [];

  // Normalize whitespace and self-closing tags
  const normalized = html.trim().replace(/\r\n?/g, "\n").replace(/<br\s*\/?>/gi, "<br>");

  // Tokenize: tags + text
  const tokenRegex = /<\/?[a-zA-Z][^>]*>|[^<]+/g;
  const tokens = normalized.match(tokenRegex) || [];

  const result: React.ReactNode[] = [];
  const styleStack: InlineStyle[] = [{ ...BASE }];
  const tagStack: string[] = []; // track opening tag names for proper popping

  // List handling
  const listStack: { type: "ul" | "ol"; index: number }[] = [];
  let pendingListItemMarker = false;

  // Link handling
  let currentHref: string | null = null;

  let keyCounter = 0;
  const k = () => `rt-${keyCounter++}`;

  let lastWasNewline = true;

  const pushText = (text: string) => {
    if (!text) return;
    lastWasNewline = false;
    const style = styleStack[styleStack.length - 1];

    if (pendingListItemMarker) {
      pendingListItemMarker = false;
      const top = listStack[listStack.length - 1];
      const indent = "  ".repeat(Math.max(0, listStack.length - 1));
      const marker = top?.type === "ol" ? `${top.index}. ` : "• ";
      result.push(
        <Text key={k()} style={{ ...style, fontFamily: "Helvetica" }}>
          {indent + marker}
        </Text>,
      );
    }

    if (currentHref) {
      result.push(
        <Link key={k()} src={currentHref} style={{ ...style, color: "#b3802b" }}>
          {text}
        </Link>,
      );
    } else {
      result.push(
        <Text key={k()} style={style}>
          {text}
        </Text>,
      );
    }
  };

  const newline = () => {
    if (lastWasNewline) return;
    result.push(<Text key={k()}>{"\n"}</Text>);
    lastWasNewline = true;
  };

  for (const token of tokens) {
    if (!token) continue;

    if (token.startsWith("<")) {
      const { name, isClosing, attrString } = parseTag(token);

      if (isClosing) {
        // Block-level closers: emit newline
        if (name === "p" || name === "div" || name === "h1" || name === "h2" || name === "h3" || name === "h4" || name === "h5" || name === "h6") {
          // Pop style if we pushed one for this block
          const lastIdx = tagStack.lastIndexOf(name);
          if (lastIdx !== -1) {
            tagStack.splice(lastIdx, 1);
            if (styleStack.length > 1) styleStack.pop();
          }
          newline();
        } else if (name === "li") {
          const lastIdx = tagStack.lastIndexOf("li");
          if (lastIdx !== -1) {
            tagStack.splice(lastIdx, 1);
            if (styleStack.length > 1) styleStack.pop();
          }
          newline();
          const top = listStack[listStack.length - 1];
          if (top?.type === "ol") top.index += 1;
        } else if (name === "ul" || name === "ol") {
          if (listStack.length > 0) listStack.pop();
        } else if (name === "a") {
          currentHref = null;
        } else if (name === "b" || name === "strong" || name === "i" || name === "em" || name === "u" || name === "s" || name === "strike" || name === "del" || name === "span" || name === "font") {
          const lastIdx = tagStack.lastIndexOf(name);
          if (lastIdx !== -1) {
            tagStack.splice(lastIdx, 1);
            if (styleStack.length > 1) styleStack.pop();
          }
        }
        continue;
      }

      // Self-closing or void elements
      if (name === "br") {
        newline();
        continue;
      }
      if (name === "hr") {
        result.push(
          <Text
            key={k()}
            style={{
              fontFamily: "Helvetica",
              fontSize: 9,
              color: "#888888",
              letterSpacing: -0.5,
            }}>
            {"-".repeat(210)}
          </Text>,
        );
        newline();
        continue;
      }

      // Block / inline opening tags
      if (name === "ul" || name === "ol") {
        listStack.push({ type: name, index: 1 });
        continue;
      }

      if (name === "li") {
        pendingListItemMarker = true;
        const next = applyOpenTag(styleStack[styleStack.length - 1], name, attrString);
        styleStack.push(next);
        tagStack.push(name);
        continue;
      }

      if (name === "a") {
        const hrefMatch = attrString.match(/href\s*=\s*"([^"]*)"|href\s*=\s*'([^']*)'/i);
        currentHref = hrefMatch ? hrefMatch[1] || hrefMatch[2] || null : null;
        continue;
      }

      // Generic open: derive next style and push
      const next = applyOpenTag(styleStack[styleStack.length - 1], name, attrString);
      styleStack.push(next);
      tagStack.push(name);
    } else {
      // Text content
      const text = decodeEntities(token);
      // Collapse multiple internal whitespace but keep meaningful spaces
      const cleaned = text.replace(/[ \t]+/g, " ");
      if (cleaned && cleaned !== "\n") {
        pushText(cleaned);
      }
    }
  }

  return result;
};
