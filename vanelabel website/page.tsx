import ProductCard from "../components/shop/ProductCard"

export default function HomePage() {
  const products = [
    {
      id: 1,
      name: "Luxury Beige Abaya",
      price: 8500,
      image: "https://images.unsplash.com/photo-1520975922284-7d4c3b2c7f8c"
    },
    {
      id: 2,
      name: "Cream Silk Dress",
      price: 12000,
      image: "https://images.unsplash.com/photo-1521335629791-ce4aec67dd49"
    },
    {
      id: 3,
      name: "Champagne Gold Outfit",
      price: 15000,
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9"
    }
  ]

  return (
    <div style={{ fontFamily: "Arial" }}>

      {/* HERO SECTION */}
      <section style={{
        padding: "80px 20px",
        textAlign: "center",
        background: "#f9f6f2"
      }}>
        <h1 style={{ fontSize: "40px" }}>
          Vane Label
        </h1>

        <p style={{ fontSize: "18px", color: "#555" }}>
          Luxury Pakistani Fashion Brand
        </p>

        <button style={{
          marginTop: "20px",
          padding: "12px 20px",
          background: "#000",
          color: "#fff",
          border: "none",
          cursor: "pointer"
        }}>
          Shop Now
        </button>
      </section>

      {/* FEATURED PRODUCTS */}
      <section style={{ padding: "40px 20px" }}>
        <h2>Featured Collection</h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "20px"
        }}>
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section style={{
        padding: "60px 20px",
        background: "#fff"
      }}>
        <h2>About Vane Label</h2>

        <p style={{ maxWidth: "600px" }}>
          Vane Label is a luxury Pakistani fashion brand focused on
          minimal elegance, premium fabrics, and timeless designs.
        </p>
      </section>

      {/* NEWSLETTER */}
      <section style={{
        padding: "50px 20px",
        textAlign: "center",
        background: "#f5f5f5"
      }}>
        <h2>Join Our Newsletter</h2>

        <input
          placeholder="Enter your email"
          style={{
            padding: "10px",
            marginTop: "10px",
            width: "250px"
          }}
        />

        <br />

        <button style={{
          marginTop: "10px",
          padding: "10px 15px",
          background: "#000",
          color: "#fff",
          border: "none"
        }}>
          Subscribe
        </button>
      </section>

    </div>
  )
}   import { useState, useContext } from "react"
import { CartContext } from "../layout"

export default function CheckoutPage() {
  const cartContext = useContext(CartContext)

  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [city, setCity] = useState("")
  const [notes, setNotes] = useState("")

  if (!cartContext) return null

  const total = cartContext.cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const generateWhatsAppMessage = () => {
    let message = `Assalam-o-Alaikum,%0A%0AI would like to place an order.%0A%0A`

    message += `Name: ${name}%0A`
    message += `Phone: ${phone}%0A`
    message += `Address: ${address}%0A`
    message += `City: ${city}%0A`
    message += `Notes: ${notes}%0A%0A`

    message += `Items:%0A`

    cartContext.cart.forEach((item) => {
      message += `- ${item.name} | Qty: ${item.quantity} | Rs ${item.price}%0A`
    })

    message += `%0ATotal: Rs ${total}%0A%0A`
    message += `Please confirm my order.`

    return message
  }

  const placeOrder = () => {
    const phoneNumber = "92XXXXXXXXXX" // 🔴 replace with your WhatsApp number
    const url = `https://wa.me/${phoneNumber}?text=${generateWhatsAppMessage()}`

    window.open(url, "_blank")
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>

      <h1>Checkout</h1>

      {/* FORM */}
      <div style={{ maxWidth: "400px" }}>

        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <input
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <input
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <input
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <textarea
          placeholder="Order Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

      </div>

      {/* ORDER SUMMARY */}
      <div style={{ marginTop: "20px" }}>
        <h3>Order Summary</h3>

        {cartContext.cart.map((item, index) => (
          <p key={index}>
            {item.name} - Qty {item.quantity} - Rs {item.price}
          </p>
        ))}

        <h3>Total: Rs {total}</h3>
      </div>

      {/* PLACE ORDER BUTTON */}
      <button
        onClick={placeOrder}
        style={{
          marginTop: "20px",
          padding: "12px 20px",
          background: "green",
          color: "#fff",
          border: "none",
          cursor: "pointer"
        }}
      >
        Confirm Order on WhatsApp
      </button>

    </div>
  )
}   import { useState } from "react"

type Product = {
  id: number
  name: string
  price: number
  category: string
  image: string
}

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState("")
  const [image, setImage] = useState("")

  const addProduct = () => {
    if (!name || !price) return

    const newProduct: Product = {
      id: Date.now(),
      name,
      price: Number(price),
      category,
      image
    }

    setProducts([...products, newProduct])

    // clear form
    setName("")
    setPrice("")
    setCategory("")
    setImage("")
  }

  const deleteProduct = (id: number) => {
    setProducts(products.filter(p => p.id !== id))
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>

      <h1>Admin Panel - Vane Label</h1>

      {/* ADD PRODUCT FORM */}
      <div style={{
        maxWidth: "400px",
        padding: "15px",
        border: "1px solid #ddd",
        marginBottom: "20px"
      }}>

        <h3>Add Product</h3>

        <input
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <input
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <button
          onClick={addProduct}
          style={{
            padding: "10px",
            width: "100%",
            background: "black",
            color: "white",
            border: "none"
          }}
        >
          Add Product
        </button>
      </div>

      {/* PRODUCT LIST */}
      <h2>Products</h2>

      {products.length === 0 ? (
        <p>No products added yet.</p>
      ) : (
        products.map(product => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              marginBottom: "10px"
            }}
          >
            {product.image && (
              <img
                src={product.image}
                alt={product.name}
                style={{ width: "100px" }}
              />
            )}

            <h3>{product.name}</h3>
            <p>Rs {product.price}</p>
            <p>{product.category}</p>

            <button
              onClick={() => deleteProduct(product.id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "5px"
              }}
            >
              Delete
            </button>
          </div>
        ))
      )}

    </div>
  )
}