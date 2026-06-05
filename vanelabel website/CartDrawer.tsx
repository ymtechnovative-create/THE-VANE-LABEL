import { useContext } from "react"
import { CartContext } from "../layout"

export default function CartDrawer() {
  const cartContext = useContext(CartContext)

  if (!cartContext) return null

  const total = cartContext.cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <div style={{
      position: "fixed",
      right: 0,
      top: 0,
      width: "300px",
      height: "100vh",
      background: "#fff",
      borderLeft: "1px solid #ddd",
      padding: "20px"
    }}>
      
      <h2>Cart</h2>

      {cartContext.cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cartContext.cart.map((item, index) => (
          <div key={index} style={{ marginBottom: "10px" }}>
            <p>{item.name}</p>
            <p>Rs {item.price}</p>
            <p>Qty: {item.quantity}</p>
          </div>
        ))
      )}

      <hr />

      <h3>Total: Rs {total}</h3>

      <button style={{
        marginTop: "10px",
        padding: "10px",
        width: "100%"
      }}>
        Checkout
      </button>

    </div>
  )
}