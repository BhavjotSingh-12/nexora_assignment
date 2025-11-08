import { useState } from "react";

export default function CheckoutForm({ onSubmit, disabled }) {
  const [form, setForm] = useState({ name: "", email: "" });

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(form);
    setForm({ name: "", email: "" });
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}
    >
      <input
        className="input"
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />
      <input
        className="input"
        placeholder="Email"
        type="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
      />
      <button className="button primary" type="submit" disabled={disabled}>
        Checkout
      </button>
    </form>
  );
}
