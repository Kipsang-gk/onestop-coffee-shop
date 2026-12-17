import ProductCard from './ProductCard';

export default function ProductGrid({ coffees, admin = false, onEdit, onDelete }) {
  if (!coffees.length) return <p className="empty-state">No products found. Try another search.</p>;
  return (
    <div className="product-grid">
      {coffees.map((coffee) => (
        <ProductCard key={coffee.id} coffee={coffee} admin={admin} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
