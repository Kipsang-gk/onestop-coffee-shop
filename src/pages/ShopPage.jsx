import { useMemo, useState } from 'react';
import ProductGrid from '../components/ProductGrid';
import { useCoffees } from '../context/CoffeeContext';

export default function ShopPage() {
  const { coffees, status, error, refresh } = useCoffees();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return coffees.filter((coffee) => {
      const matchesText = [coffee.name, coffee.description, coffee.origin, coffee.category]
        .some((value) => String(value || '').toLowerCase().includes(query));
      return matchesText && (category === 'All' || coffee.category === category);
    });
  }, [coffees, search, category]);

  return (
    <section className="content-section">
      <div className="section-heading">
        <p className="eyebrow">Find your favourite</p>
        <h1>Our Coffee Collection</h1>
        <p>Discover a coffee for every moment.</p>
      </div>
      <div className="toolbar">
        <label className="search-box"><span className="sr-only">Search products</span>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search coffee…" />
        </label>
        <label className="filter-label">Category
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {['All', 'Beans', 'Roast', 'Decaf', 'Accessories'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>
      {status === 'loading' && <p className="empty-state">Loading coffee…</p>}
      {status === 'error' && <div className="empty-state">{error} <button className="text-button" onClick={refresh}>Retry</button></div>}
      {status === 'success' && <ProductGrid coffees={filtered} />}
    </section>
  );
}
