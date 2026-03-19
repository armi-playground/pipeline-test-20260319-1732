import { useEffect, useState } from 'react';
import type { Item } from './types';

const API_BASE = 'http://localhost:3001';

export function ItemsList() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchItems() {
      try {
        const response = await fetch(`${API_BASE}/api/items`);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data: Item[] = await response.json();
        setItems(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch items');
      } finally {
        setLoading(false);
      }
    }

    fetchItems();
  }, []);

  if (loading) {
    return (
      <div className="items-loading">
        <div className="loading-spinner"></div>
        <p>Loading items...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="items-error">
        <p>Error loading items: {error}</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="items-empty">
        <p>No items found.</p>
      </div>
    );
  }

  return (
    <div className="items-grid">
      {items.map((item) => (
        <div key={item.id} className="item-card">
          <h3 className="item-name">{item.name}</h3>
          <p className="item-description">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
