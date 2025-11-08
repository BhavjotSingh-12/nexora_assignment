export default function ReceiptModal({ receipt, onClose }) {
  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>Receipt</h3>
        <div className="small">Order ID: {receipt.id}</div>
        <div className="small">
          Name: {receipt.name} — Email: {receipt.email}
        </div>
        <div className="small">
          Date: {new Date(receipt.createdAt).toLocaleString()}
        </div>
        <hr />
        {receipt.items.map((it, i) => (
          <div key={i} className="row" style={{ marginBottom: 6 }}>
            <div>
              {it.name} x {it.qty}
            </div>
            <div>Rs.{it.lineTotal.toFixed(2)}</div>
          </div>
        ))}
        <hr />
        <div className="row">
          <strong>Total</strong>
          <strong>Rs.{receipt.total.toFixed(2)}</strong>
        </div>
        <div style={{ marginTop: 12 }}>
          <button className="button" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
