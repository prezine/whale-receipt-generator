export const RECEIPT_STYLES = {
  bestbuy: {
    primaryColor: "#003da6",
    backgroundColor: "#ffffff",
    fontFamily: "monospace",
    fontSize: "12px",
    maxWidth: "320px",
  },
  amazon: {
    primaryColor: "#ff9900",
    backgroundColor: "#ffffff",
    fontFamily: "Arial, sans-serif",
    fontSize: "14px",
    maxWidth: "400px",
  },
  mcdonalds: {
    primaryColor: "#ffcc00",
    backgroundColor: "#ffffff",
    fontFamily: "monospace",
    fontSize: "12px",
    maxWidth: "300px",
  },
  aws: {
    primaryColor: "#ff9900",
    backgroundColor: "#ffffff",
    fontFamily: "Arial, sans-serif",
    fontSize: "14px",
    maxWidth: "400px",
  },
  starbucks: {
    primaryColor: "#00704a",
    backgroundColor: "#ffffff",
    fontFamily: "monospace",
    fontSize: "12px",
    maxWidth: "300px",
  },
  walmart: {
    primaryColor: "#0071ce",
    backgroundColor: "#ffffff",
    fontFamily: "monospace",
    fontSize: "12px",
    maxWidth: "300px",
  },
  target: {
    primaryColor: "#cc0000",
    backgroundColor: "#ffffff",
    fontFamily: "monospace",
    fontSize: "12px",
    maxWidth: "300px",
  },
  apple: {
    primaryColor: "#000000",
    backgroundColor: "#ffffff",
    fontFamily: "Arial, sans-serif",
    fontSize: "14px",
    maxWidth: "400px",
  },
} as const

export type CompanyType = keyof typeof RECEIPT_STYLES

export function getReceiptStyle(company: CompanyType) {
  return RECEIPT_STYLES[company] || RECEIPT_STYLES.bestbuy
}

export function formatReceiptDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  })
}

export function formatReceiptTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  })
}

export function generateReceiptId(company: CompanyType): string {
  const prefixes = {
    bestbuy: "BB",
    amazon: "AMZ",
    mcdonalds: "MCD",
    aws: "AWS",
    starbucks: "SBX",
    walmart: "WMT",
    target: "TGT",
    apple: "APL",
  }

  const prefix = prefixes[company] || "RCP"
  const timestamp = Date.now().toString().slice(-6)
  const random = Math.random().toString(36).substr(2, 3).toUpperCase()

  return `${prefix}${timestamp}${random}`
}
