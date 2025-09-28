"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Trash2, Plus, Download, Eye } from "lucide-react"
import { generateReceiptPDF, generateTransactionId } from "@/lib/pdf-generator"
import {
  BestBuyReceipt,
  AmazonReceipt,
  McDonaldsReceipt,
  AWSReceipt,
  StarbucksReceipt,
  WalmartReceipt,
  TargetReceipt,
  AppleStoreReceipt,
} from "@/components/receipt-templates"
import type { ReceiptItem, ReceiptData } from "@/types/receipt"

const companies = [
  { value: "bestbuy", label: "Best Buy", logo: "🛒" },
  { value: "amazon", label: "Amazon", logo: "📦" },
  { value: "mcdonalds", label: "McDonald's", logo: "🍟" },
  { value: "aws", label: "AWS", logo: "☁️" },
  { value: "starbucks", label: "Starbucks", logo: "☕" },
  { value: "walmart", label: "Walmart", logo: "🏪" },
  { value: "target", label: "Target", logo: "🎯" },
  { value: "apple", label: "Apple Store", logo: "🍎" },
]

export default function ReceiptGenerator() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedCompany, setSelectedCompany] = useState("")
  const [items, setItems] = useState<ReceiptItem[]>([{ id: "1", name: "", price: 0, quantity: 1 }])
  const [isGenerating, setIsGenerating] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const receiptRef = useRef<HTMLDivElement>(null)

  const addItem = () => {
    const newItem: ReceiptItem = {
      id: Date.now().toString(),
      name: "",
      price: 0,
      quantity: 1,
    }
    setItems([...items, newItem])
  }

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter((item) => item.id !== id))
    }
  }

  const updateItem = (id: string, field: keyof ReceiptItem, value: string | number) => {
    setItems(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)))
  }

  const calculateTotals = () => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const tax = subtotal * 0.08 // 8% tax rate
    const total = subtotal + tax
    return { subtotal, tax, total }
  }

  const generatePDF = async () => {
    if (!receiptRef.current) return

    setIsGenerating(true)

    try {
      const { subtotal, tax, total } = calculateTotals()
      const receiptData: ReceiptData = {
        company: selectedCompany,
        items: items.filter((item) => item.name.trim() !== ""),
        subtotal,
        tax,
        total,
        date: new Date().toLocaleDateString(),
        transactionId: generateTransactionId(),
      }

      await generateReceiptPDF(receiptData, receiptRef.current)
    } catch (error) {
      console.error("PDF generation failed:", error)
      alert("Failed to generate PDF. Please try again.")
    } finally {
      setIsGenerating(false)
    }
  }

  const getReceiptComponent = () => {
    const { subtotal, tax, total } = calculateTotals()
    const receiptData: ReceiptData = {
      company: selectedCompany,
      items: items.filter((item) => item.name.trim() !== ""),
      subtotal,
      tax,
      total,
      date: new Date().toLocaleDateString(),
      transactionId: generateTransactionId(),
    }

    switch (selectedCompany) {
      case "bestbuy":
        return <BestBuyReceipt data={receiptData} />
      case "amazon":
        return <AmazonReceipt data={receiptData} />
      case "mcdonalds":
        return <McDonaldsReceipt data={receiptData} />
      case "aws":
        return <AWSReceipt data={receiptData} />
      case "starbucks":
        return <StarbucksReceipt data={receiptData} />
      case "walmart":
        return <WalmartReceipt data={receiptData} />
      case "target":
        return <TargetReceipt data={receiptData} />
      case "apple":
        return <AppleStoreReceipt data={receiptData} />
      default:
        return <BestBuyReceipt data={receiptData} />
    }
  }

  const canProceedToStep2 = selectedCompany !== ""
  const canProceedToStep3 = items.some((item) => item.name.trim() !== "" && item.price > 0)

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Receipt Generator</h1>
          <p className="text-muted-foreground">Generate realistic receipts from popular companies</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            {/* Step 1: Select Company */}
            <Card className="border-2 border-primary mb-6">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                    1
                  </div>
                  <h2 className="text-xl font-bold text-foreground">SELECT RECEIPT TYPE</h2>
                </div>

                <p className="text-muted-foreground mb-6">
                  Choose the company for which you want to generate a receipt
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {companies.map((company) => (
                    <button
                      key={company.value}
                      onClick={() => setSelectedCompany(company.value)}
                      className={`p-4 border-2 rounded-lg transition-all hover:border-primary ${
                        selectedCompany === company.value ? "border-primary bg-primary/5" : "border-border"
                      }`}
                    >
                      <div className="text-2xl mb-2">{company.logo}</div>
                      <div className="font-medium text-sm">{company.label}</div>
                    </button>
                  ))}
                </div>

                {selectedCompany && (
                  <Button
                    onClick={() => setCurrentStep(2)}
                    className="mt-6 bg-accent hover:bg-accent/90 text-accent-foreground"
                  >
                    Continue to Items
                  </Button>
                )}
              </div>
            </Card>

            {/* Step 2: Add Items */}
            {currentStep >= 2 && (
              <Card className="border-2 border-primary mb-6">
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                      2
                    </div>
                    <h2 className="text-xl font-bold text-foreground">ADD ITEMS</h2>
                  </div>

                  <p className="text-muted-foreground mb-6">Add the items that should appear on your receipt</p>

                  <div className="space-y-4">
                    {items.map((item, index) => (
                      <div key={item.id} className="flex gap-4 items-end">
                        <div className="flex-1">
                          <Label htmlFor={`item-name-${item.id}`}>Item Name</Label>
                          <Input
                            id={`item-name-${item.id}`}
                            value={item.name}
                            onChange={(e) => updateItem(item.id, "name", e.target.value)}
                            placeholder="Enter item name"
                            className="border-2 border-primary"
                          />
                        </div>
                        <div className="w-32">
                          <Label htmlFor={`item-price-${item.id}`}>Price ($)</Label>
                          <Input
                            id={`item-price-${item.id}`}
                            type="number"
                            step="0.01"
                            value={item.price || ""}
                            onChange={(e) => updateItem(item.id, "price", Number.parseFloat(e.target.value) || 0)}
                            placeholder="0.00"
                            className="border-2 border-primary"
                          />
                        </div>
                        <div className="w-24">
                          <Label htmlFor={`item-quantity-${item.id}`}>Qty</Label>
                          <Input
                            id={`item-quantity-${item.id}`}
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => updateItem(item.id, "quantity", Number.parseInt(e.target.value) || 1)}
                            className="border-2 border-primary"
                          />
                        </div>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => removeItem(item.id)}
                          disabled={items.length === 1}
                          className="border-2 border-primary"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-4 mt-6">
                    <Button variant="outline" onClick={addItem} className="border-2 border-primary bg-transparent">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Item
                    </Button>

                    {canProceedToStep3 && (
                      <Button
                        onClick={() => {
                          setCurrentStep(3)
                          setShowPreview(true)
                        }}
                        className="bg-accent hover:bg-accent/90 text-accent-foreground"
                      >
                        Review & Generate
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            )}

            {/* Step 3: Generate Receipt */}
            {currentStep >= 3 && (
              <Card className="border-2 border-primary">
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                      3
                    </div>
                    <h2 className="text-xl font-bold text-foreground">GENERATE RECEIPT</h2>
                  </div>

                  <p className="text-muted-foreground mb-6">Review your items and generate the PDF receipt</p>

                  <div className="bg-muted/50 border-2 border-primary rounded-lg p-6 mb-6">
                    <h3 className="font-bold text-lg mb-4">Receipt Summary</h3>

                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between font-medium">
                        <span>Company:</span>
                        <span>{companies.find((c) => c.value === selectedCompany)?.label}</span>
                      </div>
                      <div className="flex justify-between font-medium">
                        <span>Date:</span>
                        <span>{new Date().toLocaleDateString()}</span>
                      </div>
                    </div>

                    <div className="border-t border-primary pt-4 mb-4">
                      <h4 className="font-medium mb-2">Items:</h4>
                      {items
                        .filter((item) => item.name.trim() !== "")
                        .map((item) => (
                          <div key={item.id} className="flex justify-between text-sm">
                            <span>
                              {item.name} (x{item.quantity})
                            </span>
                            <span>${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                    </div>

                    <div className="border-t border-primary pt-4 space-y-1">
                      <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span>${calculateTotals().subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax (8%):</span>
                        <span>${calculateTotals().tax.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between font-bold text-lg border-t border-primary pt-2">
                        <span>Total:</span>
                        <span>${calculateTotals().total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button
                      onClick={() => setShowPreview(!showPreview)}
                      variant="outline"
                      className="flex-1 border-2 border-primary"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      {showPreview ? "Hide Preview" : "Show Preview"}
                    </Button>

                    <Button
                      onClick={generatePDF}
                      disabled={isGenerating}
                      className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground text-lg py-6"
                    >
                      {isGenerating ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-accent-foreground mr-2"></div>
                          Generating PDF...
                        </>
                      ) : (
                        <>
                          <Download className="h-5 w-5 mr-2" />
                          Generate PDF
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Receipt Preview */}
          {showPreview && currentStep >= 3 && (
            <div className="lg:sticky lg:top-4">
              <Card className="border-2 border-primary">
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Receipt Preview</h3>
                  <div className="bg-gray-100 p-4 rounded-lg overflow-auto max-h-[600px]">
                    <div ref={receiptRef}>{getReceiptComponent()}</div>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
