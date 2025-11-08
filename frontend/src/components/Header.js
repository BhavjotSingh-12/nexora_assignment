export default function Header({ total }) {
  return (
    <div className="header">
      <h1>Commerce — Mock Cart</h1>
      <div className="small">Cart total: Rs.{total?.toFixed(2) || "0.00"}</div>
    </div>
  );
}
