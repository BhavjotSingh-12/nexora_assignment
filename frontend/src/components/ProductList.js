export default function ProductList({ products, addToCart, loading }) {
  return (
    <>
      <h2>Products</h2>
      <div className="grid">
        {products.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.name}</h3>
            <div className="small">Rs.{p.price.toFixed(2)}</div>
            <div style={{ marginTop: 12 }}>
              <button
                className="button primary"
                onClick={() => addToCart(p.id)}
                disabled={loading}
              >
                Add to cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
