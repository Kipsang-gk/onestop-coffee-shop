export default function ProductCard({ coffee, onEdit, onDelete, admin = false }) {
  return (
    <article className="product-card">
      <div className="product-art" aria-hidden="true">☕</div>
      <h3>{coffee.name}</h3>
      <p>{coffee.description}</p>
      <p className="product-origin">Origin: {coffee.origin}</p>
      <strong className="price">KSh {Number(coffee.price).toLocaleString('en-KE')}</strong>
      {admin && (
        <div className="card-actions">
          <button className="button button-small" onClick={() => onEdit(coffee)}>Edit</button>
          <button className="button button-small button-danger" onClick={() => onDelete(coffee.id)}>Delete</button>
        </div>
      )}
    </article>
  );
}
