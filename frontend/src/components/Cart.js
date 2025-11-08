export default function Cart({ cart, updateQty, removeFromCart }) {
  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cart.items.length === 0 && <div className="small">Cart is empty</div>}

      {cart.items.map((it) => (
        <div key={it.id} className="row" style={{ marginBottom: 10 }}>
          <div>
            <strong>{it.name}</strong>
            <div className="small">
              Rs.{it.price.toFixed(2)} x {it.qty} = Rs.{it.lineTotal.toFixed(2)}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button onClick={() => updateQty(it.id, it.qty - 1)}>-</button>
            <div className="small">{it.qty}</div>
            <button onClick={() => updateQty(it.id, it.qty + 1)}>+</button>
            <button onClick={() => removeFromCart(it.id)}>Remove</button>
          </div>
        </div>
      ))}

      <div className="row" style={{ marginTop: 12 }}>
        <div className="small">Total</div>
        <strong>Rs.{cart.total?.toFixed(2) || "0.00"}</strong>
      </div>
    </div>
  );
}
