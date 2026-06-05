import { useContext } from "react"
import { CartContext } from "../layout"

type Product = {
  id: number
  name: string
  price: number
  image?: string
}

export default function ProductCard({ product }: { product: Product }) {
  const cartContext = useContext(CartContext)

  const addToCart = () => {
    if (!cartContext) return

    cartContext.addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1
    })
  }

  return (
    <div style={{
      border: "1px solid #ddd",
      padding: "15px",
      borderRadius: "8px",
      marginBottom: "15px"
    }}>
      
      {product.image && (
        <img
          src={product.image}
          alt={product.name}
          style={{ width: "100%", borderRadius: "6px" }}
        />
      )}

      <h3>{product.name}</h3>
      <p>Rs {product.price}</p>

      <button
        onClick={addToCart}
        style={{
          padding: "8px 12px",
          background: "#000",
          color: "#fff",
          border: "none",
          cursor: "pointer",
          marginTop: "10px"
        }}
      >
        Add to Cart
      </button>
      
    </div>
  )
}