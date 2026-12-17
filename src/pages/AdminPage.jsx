import { useState } from 'react';
import ProductForm from '../components/ProductForm';
import ProductGrid from '../components/ProductGrid';
import { useCoffees } from '../context/CoffeeContext';

export default function AdminPage() {
  const { coffees, status, addCoffee, updateCoffee, deleteCoffee } = useCoffees();
  const [selected, setSelected] = useState(null);
  const [notice, setNotice] = useState('');

  async function save(values) {
    if (selected) {
      await updateCoffee(selected.id, values);
      setNotice('Product updated successfully.');
      setSelected(null);
    } else {
      await addCoffee(values);
      setNotice('Product added successfully.');
    }
  }

  async function remove(id) {
    if (!window.confirm('Delete this product? This cannot be undone.')) return;
    await deleteCoffee(id);
    if (selected?.id === id) setSelected(null);
    setNotice('Product deleted.');
  }

  return (
    <section className="content-section admin-section">
      <div className="section-heading">
        <p className="eyebrow">Manage your catalogue</p>
        <h1>Admin Portal</h1>
        <p>Add products and keep your coffee details up to date.</p>
      </div>
      <div className="admin-layout">
        <ProductForm selected={selected} onSave={save} onCancel={() => setSelected(null)} />
        <section className="inventory">
          <div className="inventory-heading"><h2>Products</h2><span>{coffees.length} items</span></div>
          {notice && <p className="success-message" role="status">{notice}</p>}
          {status === 'loading' ? <p>Loading products…</p> :
            <ProductGrid coffees={coffees} admin onEdit={setSelected} onDelete={remove} />}
        </section>
      </div>
    </section>
  );
}
