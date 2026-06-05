import "./globals.css"
import { ReactNode, createContext, useState } from "react"

type CartItem = {
  id: number
  name: string
  price: number
  quantity: number
}

type CartContextType = {
  cart: CartItem[]
  addToCart: (item: CartItem) => void
}

export const CartContext = createContext<CartContextType | null>(null)

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  const [cart, setCart] = useState<CartItem[]>([])

  const addToCart = (item: CartItem) => {
    setCart(prev => [...prev, item])
  }

  return (
    <html lang="en">
      <body>
        <CartContext.Provider value={{ cart, addToCart }}>
          <header style={{ padding: "20px", borderBottom: "1px solid #ddd" }}>
            <h2>Vane Label</h2>
          </header>

          {children}

          <footer style={{ padding: "20px", marginTop: "40px", borderTop: "1px solid #ddd" }}>
            <p>© 2026 Vane Label</p>
          </footer>
        </CartContext.Provider>
      </body>
    </html>
  )
}