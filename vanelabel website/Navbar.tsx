import { useContext } from "react"
import { CartContext } from "../layout"

export default function Navbar() {
  const cartContext = useContext(CartContext)

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px 20px",
      borderBottom: "1px solid #ddd"
    }}>
      
      <h2>Vane Label</h2>

      <div style={{ display: "flex", gap: "15px" }}>
        <a href="/">Home</a>
        <a href="/shop.html">Shop</a>
        <a href="/cart.html">
          Cart ({cartContext?.cart?.length || 0})
        </a>
      </div>
      
    </nav>
  )
}