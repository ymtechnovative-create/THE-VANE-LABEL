import { useState } from "react"

type CartItem = {
  id: number
  name: string
  price: number
  quantity: number
}

export default function Cart() {
  const [cart, setCart] = useState<CartItem[]>([
    { id: 1, name: "Sample Product", price: 5000, quantity: 1 }
  ])

  const removeItem = (id: number) => {
    setCart(cart.filter(item => item.id !== id))
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <div style={{ padding: "20px" }}>
      <h1>Shopping Cart</h1>

      {cart.map(item => (
        <div key={item.id} style={{ marginBottom: "10px" }}>
          <h3>{item.name}</h3>
          <p>Price: Rs {item.price}</p>
          <p>Quantity: {item.quantity}</p>

          <button onClick={() => removeItem(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <hr />

      <h2>Total: Rs {total}</h2>

      <button>Checkout on WhatsApp</button>
    </div>
  )
}