import html2canvas from "html2canvas"
import jsPDF from "jspdf"
import type { ReceiptData } from "@/types/receipt"
import { getReceiptStyle, type CompanyType } from "./receipt-styles"

export async function generateReceiptPDF(receiptData: ReceiptData, receiptElement: HTMLElement): Promise<void> {
  try {
    const style = getReceiptStyle(receiptData.company as CompanyType)

    // Create canvas from the receipt element with optimized settings
    const canvas = await html2canvas(receiptElement, {
      scale: 3, // Higher resolution for better quality
      useCORS: true,
      allowTaint: true,
      backgroundColor: style.backgroundColor,
      width: receiptElement.scrollWidth,
      height: receiptElement.scrollHeight,
      logging: false, // Disable console logs
      imageTimeout: 15000, // 15 second timeout
      removeContainer: true,
    })

    // Calculate optimal dimensions for PDF based on receipt width
    const receiptWidth = Number.parseInt(style.maxWidth.replace("px", ""))
    const pdfWidth = Math.min(210, receiptWidth * 0.75) // Convert px to mm, max A4 width
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width

    // Create PDF with custom dimensions
    const pdf = new jsPDF({
      orientation: pdfHeight > pdfWidth ? "portrait" : "landscape",
      unit: "mm",
      format: [pdfWidth, Math.max(pdfHeight, 100)], // Minimum height of 100mm
    })

    // Add the image to PDF
    pdf.addImage(
      canvas.toDataURL("image/png", 1.0),
      "PNG",
      0,
      0,
      pdfWidth,
      pdfHeight,
      undefined,
      "FAST", // Compression method
    )

    // Generate filename with company and timestamp
    const company = receiptData.company.charAt(0).toUpperCase() + receiptData.company.slice(1)
    const timestamp = new Date().toISOString().slice(0, 19).replace(/[:-]/g, "")
    const filename = `${company}_Receipt_${receiptData.transactionId}_${timestamp}.pdf`

    // Download the PDF
    pdf.save(filename)
  } catch (error) {
    console.error("Error generating PDF:", error)
    throw new Error("Failed to generate PDF. Please try again.")
  }
}

export function generateTransactionId(): string {
  return Math.random().toString(36).substr(2, 9).toUpperCase()
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount)
}
