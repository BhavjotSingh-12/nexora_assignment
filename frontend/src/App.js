import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import CheckoutForm from "./components/CheckoutForm";
import ReceiptModal from "./components/ReceiptModal";

const API = process.env.REACT_APP_API_URL || "http://localhost:4000";

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(false);
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  async function fetchProducts() {
    const r = await fetch(`${API}/api/products`);
    const data = await r.json();
    setProducts(data);
  }

  async function fetchCart() {
    const r = await fetch(`${API}/api/cart`);
    const data = await r.json();
    setCart(data);
  }

  async function addToCart(productId) {
    setLoading(true);
    const r = await fetch(`${API}/api/cart`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, qty: 1 }),
    });
    if (r.ok) await fetchCart();
    setLoading(false);
  }

  async function removeFromCart(id) {
    const r = await fetch(`${API}/api/cart/${id}`, { method: "DELETE" });
    if (r.ok) fetchCart();
  }

  async function updateQty(id, newQty) {
    const item = cart.items.find((it) => it.id === id);
    if (!item) return;
    await fetch(`${API}/api/cart/${id}`, { method: "DELETE" });
    if (newQty > 0) {
      await fetch(`${API}/api/cart`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: item.productId, qty: newQty }),
      });
    }
    fetchCart();
  }

  async function submitCheckout(formData) {
    setLoading(true);
    const r = await fetch(`${API}/api/checkout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const data = await r.json();
    setLoading(false);
    if (r.ok) {
      setReceipt(data.receipt);
      fetchCart();
    } else {
      alert(data.error || "Checkout failed");
    }
  }

  return (
    <div className="app">
      <Header total={cart.total} />
      <section>
        <ProductList
          products={products}
          addToCart={addToCart}
          loading={loading}
        />
      </section>
      <section style={{ marginTop: 20 }}>
        <Cart
          cart={cart}
          updateQty={updateQty}
          removeFromCart={removeFromCart}
        />
        <CheckoutForm
          onSubmit={submitCheckout}
          disabled={cart.items.length === 0 || loading}
        />
      </section>
      {receipt && (
        <ReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />
      )}
    </div>
  );
}
