import type { ReceiptData } from "@/types/receipt"

interface ReceiptTemplateProps {
  data: ReceiptData
}

export function BestBuyReceipt({ data }: ReceiptTemplateProps) {
  return (
    <div className="bg-white text-black p-6 max-w-sm mx-auto font-mono text-xs leading-tight">
      {/* Header */}
      <div className="text-center mb-4">
        <div className="text-2xl font-bold mb-2">BEST BUY</div>
        <div className="text-xs">
          BEST BUY #992
          <br />
          Thousands of Possibilities. Get Yours.
          <br />
          1580 Regent Ave W, Winnipeg, MB
        </div>
      </div>

      {/* Transaction Info */}
      <div className="mb-4">
        <div className="flex justify-between">
          <span>S-1k</span>
          <span>R-30</span>
          <span>BUS.DATE-{data.date}</span>
        </div>
        <div className="flex justify-between">
          <span>T- 489</span>
          <span></span>
          <span>Michael</span>
        </div>
      </div>

      <div className="text-center text-lg font-bold mb-4 border-y border-black py-2">SALE</div>

      {/* Items */}
      <div className="mb-4">
        {data.items.map((item, index) => (
          <div key={index} className="mb-3">
            <div className="flex justify-between">
              <span className="flex-1">{item.name}</span>
              <span>$ {(item.price * item.quantity).toFixed(2)}</span>
            </div>
            <div className="text-xs text-gray-600">{item.id}</div>
            {item.quantity > 1 && (
              <div className="text-xs">Approved price override $60.00 off(${item.price.toFixed(2)}-60.00)</div>
            )}
          </div>
        ))}
      </div>

      <div className="text-xs mb-2">{data.items.length} Sale item(s)</div>

      {/* Totals */}
      <div className="border-t border-black pt-2 mb-4">
        <div className="flex justify-between">
          <span>SUBTOTAL</span>
          <span>${data.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>SALE</span>
          <span></span>
        </div>
        <div className="flex justify-between">
          <span>TAX PST 7.00% OF ${data.subtotal.toFixed(2)}</span>
          <span>${data.tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>TAX</span>
          <span>5.00% OF ${data.subtotal.toFixed(2)}</span>
          <span>${(data.subtotal * 0.05).toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold text-lg border-t border-black pt-2">
          <span>TOTAL</span>
          <span>${data.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Payment */}
      <div className="mb-4">
        <div className="flex justify-between">
          <span>MasterCard</span>
          <span>${data.total.toFixed(2)}</span>
        </div>
        <div className="text-xs">
          ACCOUNT#: ****0284
          <br />
          AUTH#: 002442
        </div>
        <div className="flex justify-between mt-2">
          <span>CHANGE DUE</span>
          <span>$0.00</span>
        </div>
      </div>

      {/* Transaction Details */}
      <div className="text-xs mb-4">
        <div>Transaction Record SALE</div>
        <div>
          xxxxxxxx5541 C MASTERCARD {data.total.toFixed(2)}
          <br />
          Approved 059723
          <br />
          TERM: 097703E
          <br />
          SEQ NO:00100100109
          <br />
          ACI/TSI 001/00
          <br />
          {data.date} 14:11:21
          <br />
          AID: A0000000041
          <br />
          APN: MasterCard
          <br />
          TVR 0080008000
          <br />
          TSI F800
          <br />
          VERIFIED BY PIN
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs">Need help? Visit: BestBuy.com/Contact-Us</div>
    </div>
  )
}

export function AmazonReceipt({ data }: ReceiptTemplateProps) {
  return (
    <div className="bg-white text-black p-6 max-w-md mx-auto font-sans text-sm">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="text-3xl font-bold mb-2">amazon</div>
        <div className="text-xs text-gray-600">
          Order #{data.transactionId}
          <br />
          Shipped to: Your Address
          <br />
          Order Date: {data.date}
        </div>
      </div>

      {/* Items */}
      <div className="mb-6">
        <h3 className="font-bold mb-3">Items Ordered</h3>
        {data.items.map((item, index) => (
          <div key={index} className="mb-4 pb-4 border-b border-gray-200">
            <div className="flex justify-between">
              <div className="flex-1">
                <div className="font-medium">{item.name}</div>
                <div className="text-xs text-gray-600">Qty: {item.quantity}</div>
              </div>
              <div className="text-right">
                <div>${(item.price * item.quantity).toFixed(2)}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="border-t border-gray-300 pt-4 mb-6">
        <div className="flex justify-between mb-2">
          <span>Items:</span>
          <span>${data.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span>Shipping & handling:</span>
          <span>$0.00</span>
        </div>
        <div className="flex justify-between mb-2">
          <span>Total before tax:</span>
          <span>${data.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span>Estimated tax:</span>
          <span>${data.tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold text-lg border-t border-gray-300 pt-2">
          <span>Order Total:</span>
          <span>${data.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Payment */}
      <div className="text-xs text-gray-600 mb-4">
        <div>Payment Method: Credit Card ending in 1234</div>
        <div>Billing Address: Your Billing Address</div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-gray-500">
        Thank you for your Amazon order!
        <br />
        Questions? Visit amazon.com/help
      </div>
    </div>
  )
}

export function McDonaldsReceipt({ data }: ReceiptTemplateProps) {
  return (
    <div className="bg-white text-black p-4 max-w-xs mx-auto font-mono text-xs leading-tight">
      {/* Header */}
      <div className="text-center mb-4">
        <div className="text-xl font-bold mb-2">McDonald's</div>
        <div className="text-xs">
          1234 Main Street
          <br />
          Anytown, ST 12345
          <br />
          Tel: (555) 123-4567
        </div>
      </div>

      {/* Order Info */}
      <div className="mb-4">
        <div className="flex justify-between">
          <span>Order #:</span>
          <span>{data.transactionId}</span>
        </div>
        <div className="flex justify-between">
          <span>Date:</span>
          <span>{data.date}</span>
        </div>
        <div className="flex justify-between">
          <span>Time:</span>
          <span>{new Date().toLocaleTimeString()}</span>
        </div>
      </div>

      <div className="border-y border-black py-2 mb-4">
        <div className="text-center font-bold">DINE IN</div>
      </div>

      {/* Items */}
      <div className="mb-4">
        {data.items.map((item, index) => (
          <div key={index} className="mb-2">
            <div className="flex justify-between">
              <span>
                {item.quantity}x {item.name}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="border-t border-black pt-2 mb-4">
        <div className="flex justify-between">
          <span>Subtotal:</span>
          <span>${data.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Tax:</span>
          <span>${data.tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold border-t border-black pt-2">
          <span>Total:</span>
          <span>${data.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Payment */}
      <div className="mb-4">
        <div>Payment: Credit Card</div>
        <div>Card: ****1234</div>
        <div>Auth: {Math.random().toString(36).substr(2, 6).toUpperCase()}</div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs">
        Thank you for choosing McDonald's!
        <br />
        Tell us about your visit:
        <br />
        www.mcdvoice.com
      </div>
    </div>
  )
}

export function AWSReceipt({ data }: ReceiptTemplateProps) {
  return (
    <div className="bg-white text-black p-6 max-w-md mx-auto font-sans text-sm">
      {/* Header */}
      <div className="mb-6">
        <div className="text-2xl font-bold text-orange-500 mb-2">AWS</div>
        <div className="text-lg font-semibold mb-2">Amazon Web Services</div>
        <div className="text-xs text-gray-600">
          Invoice #{data.transactionId}
          <br />
          Billing Period: {data.date}
          <br />
          Account ID: 123456789012
        </div>
      </div>

      {/* Services */}
      <div className="mb-6">
        <h3 className="font-bold mb-3 text-gray-800">AWS Services Usage</h3>
        {data.items.map((item, index) => (
          <div key={index} className="mb-3 pb-3 border-b border-gray-200">
            <div className="flex justify-between">
              <div className="flex-1">
                <div className="font-medium">{item.name}</div>
                <div className="text-xs text-gray-600">Usage: {item.quantity} units</div>
              </div>
              <div className="text-right">
                <div>${(item.price * item.quantity).toFixed(2)}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="border-t border-gray-300 pt-4 mb-6">
        <div className="flex justify-between mb-2">
          <span>Subtotal:</span>
          <span>${data.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span>Tax:</span>
          <span>${data.tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold text-lg border-t border-gray-300 pt-2">
          <span>Total Amount:</span>
          <span>${data.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Payment Info */}
      <div className="text-xs text-gray-600 mb-4">
        <div>Payment Method: Credit Card ending in 5678</div>
        <div>Next billing date: {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}</div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-gray-500">
        AWS Customer Service
        <br />
        aws.amazon.com/support
      </div>
    </div>
  )
}

export function StarbucksReceipt({ data }: ReceiptTemplateProps) {
  return (
    <div className="bg-white text-black p-4 max-w-xs mx-auto font-mono text-xs leading-tight">
      {/* Header */}
      <div className="text-center mb-4">
        <div className="text-lg font-bold text-green-700 mb-2">STARBUCKS</div>
        <div className="text-xs">
          Store #12345
          <br />
          123 Coffee Street
          <br />
          Seattle, WA 98101
          <br />
          (206) 555-0123
        </div>
      </div>

      {/* Order Info */}
      <div className="mb-4">
        <div className="text-center font-bold">Order #{data.transactionId}</div>
        <div className="text-center">
          {data.date} {new Date().toLocaleTimeString()}
        </div>
        <div className="text-center">Barista: Sarah</div>
      </div>

      <div className="border-y border-black py-2 mb-4">
        <div className="text-center">FOR HERE</div>
      </div>

      {/* Items */}
      <div className="mb-4">
        {data.items.map((item, index) => (
          <div key={index} className="mb-2">
            <div className="flex justify-between">
              <span>
                {item.quantity} {item.name}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="border-t border-black pt-2 mb-4">
        <div className="flex justify-between">
          <span>Subtotal:</span>
          <span>${data.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Tax:</span>
          <span>${data.tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold border-t border-black pt-2">
          <span>Total:</span>
          <span>${data.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Payment */}
      <div className="mb-4">
        <div>Card Payment</div>
        <div>****1234 VISA</div>
        <div>AID: A0000000031010</div>
        <div>Auth: {Math.random().toString(36).substr(2, 6).toUpperCase()}</div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs">
        Thank you!
        <br />
        Visit starbucks.com/rewards
        <br />
        to earn Stars and rewards
      </div>
    </div>
  )
}

export function WalmartReceipt({ data }: ReceiptTemplateProps) {
  return (
    <div className="bg-white text-black p-4 max-w-xs mx-auto font-mono text-xs leading-tight">
      {/* Header */}
      <div className="text-center mb-4">
        <div className="text-xl font-bold text-blue-600 mb-2">Walmart</div>
        <div className="text-xs">
          Save money. Live better.
          <br />
          Store #1234
          <br />
          123 Walmart Way
          <br />
          Anytown, ST 12345
          <br />
          (555) 123-4567
        </div>
      </div>

      {/* Transaction Info */}
      <div className="mb-4">
        <div className="flex justify-between">
          <span>ST# 1234</span>
          <span>OP# 00001234</span>
          <span>TE# 12</span>
        </div>
        <div className="flex justify-between">
          <span>TR# {data.transactionId}</span>
          <span>{data.date}</span>
          <span>{new Date().toLocaleTimeString()}</span>
        </div>
      </div>

      {/* Items */}
      <div className="mb-4">
        {data.items.map((item, index) => (
          <div key={index} className="mb-2">
            <div className="flex justify-between">
              <span className="flex-1">{item.name}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
            <div className="text-xs text-gray-600">
              {item.id} {item.quantity} @ ${item.price.toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="border-t border-black pt-2 mb-4">
        <div className="flex justify-between">
          <span>SUBTOTAL</span>
          <span>${data.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>TAX</span>
          <span>${data.tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold text-lg border-t border-black pt-2">
          <span>TOTAL</span>
          <span>${data.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Payment */}
      <div className="mb-4">
        <div>CREDIT CARD PAYMENT</div>
        <div>CARD#: ************1234</div>
        <div>AUTH CODE: {Math.random().toString(36).substr(2, 6).toUpperCase()}</div>
        <div>REF#: {Math.random().toString(36).substr(2, 8).toUpperCase()}</div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs">
        Thank you for shopping at Walmart!
        <br />
        Visit walmart.com for great deals
      </div>
    </div>
  )
}

export function TargetReceipt({ data }: ReceiptTemplateProps) {
  return (
    <div className="bg-white text-black p-4 max-w-xs mx-auto font-mono text-xs leading-tight">
      {/* Header */}
      <div className="text-center mb-4">
        <div className="text-2xl font-bold text-red-600 mb-2">TARGET</div>
        <div className="text-xs">
          Expect More. Pay Less.
          <br />
          Store T-1234
          <br />
          123 Target Circle
          <br />
          Anytown, ST 12345
          <br />
          (555) 123-4567
        </div>
      </div>

      {/* Transaction Info */}
      <div className="mb-4">
        <div className="flex justify-between">
          <span>REF# {data.transactionId}</span>
          <span>{data.date}</span>
        </div>
        <div className="flex justify-between">
          <span>VCD# 1234-5678-9012</span>
          <span>{new Date().toLocaleTimeString()}</span>
        </div>
      </div>

      {/* Items */}
      <div className="mb-4">
        {data.items.map((item, index) => (
          <div key={index} className="mb-3">
            <div className="flex justify-between">
              <span className="flex-1">{item.name}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
            <div className="text-xs text-gray-600">
              {item.id} QTY {item.quantity} @ ${item.price.toFixed(2)} each
            </div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="border-t border-black pt-2 mb-4">
        <div className="flex justify-between">
          <span>SUBTOTAL</span>
          <span>${data.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>SALES TAX</span>
          <span>${data.tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold border-t border-black pt-2">
          <span>TOTAL</span>
          <span>${data.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Payment */}
      <div className="mb-4">
        <div>CREDIT CARD</div>
        <div>CARD: ****1234</div>
        <div>AUTH: {Math.random().toString(36).substr(2, 6).toUpperCase()}</div>
        <div>AID: A0000000031010</div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs">
        Thank you for shopping at Target!
        <br />
        Save 5% every day with RedCard
        <br />
        Visit target.com/redcard
      </div>
    </div>
  )
}

export function AppleStoreReceipt({ data }: ReceiptTemplateProps) {
  return (
    <div className="bg-white text-black p-6 max-w-md mx-auto font-sans text-sm">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="text-2xl font-bold mb-2">🍎</div>
        <div className="text-xl font-semibold mb-2">Apple Store</div>
        <div className="text-xs text-gray-600">
          123 Apple Park Way
          <br />
          Cupertino, CA 95014
          <br />
          (408) 996-1010
        </div>
      </div>

      {/* Transaction Info */}
      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <span>Receipt #:</span>
          <span>{data.transactionId}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span>Date:</span>
          <span>{data.date}</span>
        </div>
        <div className="flex justify-between">
          <span>Specialist:</span>
          <span>Alex</span>
        </div>
      </div>

      {/* Items */}
      <div className="mb-6">
        {data.items.map((item, index) => (
          <div key={index} className="mb-4 pb-4 border-b border-gray-200">
            <div className="flex justify-between">
              <div className="flex-1">
                <div className="font-medium">{item.name}</div>
                <div className="text-xs text-gray-600">Qty: {item.quantity}</div>
                <div className="text-xs text-gray-600">SKU: {item.id}</div>
              </div>
              <div className="text-right">
                <div>${(item.price * item.quantity).toFixed(2)}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="border-t border-gray-300 pt-4 mb-6">
        <div className="flex justify-between mb-2">
          <span>Subtotal:</span>
          <span>${data.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span>Tax:</span>
          <span>${data.tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold text-lg border-t border-gray-300 pt-2">
          <span>Total:</span>
          <span>${data.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Payment */}
      <div className="text-xs text-gray-600 mb-4">
        <div>Payment Method: Apple Card ****1234</div>
        <div>Authorization: {Math.random().toString(36).substr(2, 8).toUpperCase()}</div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-gray-500">
        Thank you for choosing Apple!
        <br />
        Need help? Visit apple.com/support
        <br />
        or call 1-800-APL-CARE
      </div>
    </div>
  )
}
