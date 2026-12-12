// Shows the full details of one selected item.
function formatPrice(price) {
  const value = Number(price);
  return price !== undefined && price !== null && Number.isFinite(value)
    ? `$${value.toFixed(2)}`
    : 'Not set';
}

export default function ItemDetail({ item, onBack }) {
  return (
    <article className="item-detail">
      <button type="button" className="back-link" onClick={onBack}>
        &larr; Back to list
      </button>
      <h2>{item.name}</h2>
      <p className="detail-row">Price: {formatPrice(item.price)}</p>
      <p className="detail-row muted">Item #{item.id}</p>
    </article>
  );
}
