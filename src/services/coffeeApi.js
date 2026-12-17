const STORAGE_KEY = 'coffee-r-us-products';

const starterCoffees = [
  { id: '1', name: 'Arabica Blend', description: 'Smooth, balanced everyday coffee.', origin: 'Kenya', price: 850, category: 'Beans' },
  { id: '2', name: 'Dark Roast', description: 'Bold flavour with a rich finish.', origin: 'Brazil', price: 950, category: 'Beans' },
  { id: '3', name: 'Espresso Roast', description: 'A deep roast for espresso lovers.', origin: 'Colombia', price: 1100, category: 'Roast' },
  { id: '4', name: 'House Blend', description: 'A comforting, versatile cup.', origin: 'Ethiopia', price: 780, category: 'Beans' },
  { id: '5', name: 'Decaf Coffee', description: 'Full taste without the caffeine.', origin: 'Peru', price: 900, category: 'Decaf' },
  { id: '6', name: 'Coffee Pods', description: 'Convenient pods for a quick brew.', origin: 'Kenya', price: 650, category: 'Accessories' },
  { id: '7', name: 'Cold Brew Pack', description: 'Made for a refreshing cold brew.', origin: 'Rwanda', price: 1200, category: 'Accessories' },
  { id: '8', name: 'Premium Roast', description: 'A special roast for slow mornings.', origin: 'Tanzania', price: 1350, category: 'Roast' }
];

const wait = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms));

function readStore() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {
    // Recover from malformed browser storage by restoring the sample catalogue.
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(starterCoffees));
  return starterCoffees;
}

function writeStore(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

export const coffeeApi = {
  async getAll() {
    await wait();
    return readStore();
  },
  async create(values) {
    await wait();
    const products = readStore();
    const created = { ...values, id: globalThis.crypto?.randomUUID?.() ?? String(Date.now()) };
    writeStore([created, ...products]);
    return created;
  },
  async update(id, values) {
    await wait();
    const products = readStore();
    const existing = products.find((item) => item.id === id);
    if (!existing) throw new Error('Product not found');
    const updated = { ...existing, ...values, id };
    writeStore(products.map((item) => item.id === id ? updated : item));
    return updated;
  },
  async remove(id) {
    await wait();
    writeStore(readStore().filter((item) => item.id !== id));
  }
};
