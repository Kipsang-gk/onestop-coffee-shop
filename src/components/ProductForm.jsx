import { useEffect, useState } from 'react';

const blank = { name: '', description: '', origin: '', price: '', category: 'Beans' };

export default function ProductForm({ selected, onSave, onCancel }) {
  const [form, setForm] = useState(blank);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setForm(selected ? {
      name: selected.name,
      description: selected.description,
      origin: selected.origin,
      price: String(selected.price),
      category: selected.category || 'Beans'
    } : blank);
    setError('');
  }, [selected]);

  function change(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.description.trim() || !form.origin.trim() || form.price === '') {
      setError('Please complete all fields.');
      return;
    }
    if (!Number.isFinite(Number(form.price)) || Number(form.price) <= 0) {
      setError('Enter a price greater than zero.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await onSave({ ...form, name: form.name.trim(), price: Number(form.price) });
      if (!selected) setForm(blank);
    } catch {
      setError('The product could not be saved. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="product-form" onSubmit={submit}>
      <h2>{selected ? 'Update product' : 'Add a new product'}</h2>
      <label>Product name<input name="name" value={form.name} onChange={change} placeholder="e.g. Kenyan AA" required /></label>
      <label>Description<textarea name="description" value={form.description} onChange={change} rows="3" placeholder="Describe the coffee" required /></label>
      <label>Origin<input name="origin" value={form.origin} onChange={change} placeholder="e.g. Kenya" required /></label>
      <label>Price (KSh)<input name="price" type="number" min="1" step="1" value={form.price} onChange={change} placeholder="850" required /></label>
      <label>Category
        <select name="category" value={form.category} onChange={change}>
          <option>Beans</option><option>Roast</option><option>Decaf</option><option>Accessories</option>
        </select>
      </label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-actions">
        <button className="button" type="submit" disabled={saving}>{saving ? 'Saving…' : selected ? 'Save changes' : 'Add product'}</button>
        {selected && <button className="button button-muted" type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
