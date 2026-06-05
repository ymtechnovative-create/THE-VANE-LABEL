export default function Footer() {
  return (
    <footer style={{
      marginTop: "50px",
      padding: "30px 20px",
      borderTop: "1px solid #ddd",
      textAlign: "center",
      color: "#555"
    }}>
      
      <h3>Vane Label</h3>

      <p>Luxury Pakistani Fashion Brand</p>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "15px",
        marginTop: "10px"
      }}>
        <a href="/">Home</a>
        <a href="/shop.html">Shop</a>
        <a href="/cart.html">Cart</a>
      </div>

      <p style={{ marginTop: "15px", fontSize: "12px" }}>
        © 2026 Vane Label. All rights reserved.
      </p>

    </footer>
  )
}