export interface ReceiptItem {
  id: string
  name: string
  price: number
  quantity: number
}

export interface ReceiptData {
  company: string
  items: ReceiptItem[]
  subtotal: number
  tax: number
  total: number
  date: string
  transactionId: string
}
