// ITCS333 A7 — root component.
// Fetches items from /api/items and switches between the list view and the
// detail view. New items are POSTed and appended to the list.
import { useCallback, useEffect, useState } from 'react';
import { fetchItems, createItem } from './api';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';
import { Loading, ErrorMessage } from './components/StatusMessage';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchItems(controller.signal)
      .then((data) => setItems(Array.isArray(data) ? data : []))
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [reloadKey]);

  const retry = useCallback(() => setReloadKey((k) => k + 1), []);

  async function handleAdd(newItem) {
    const created = await createItem(newItem);
    // Update the list right away with the item returned by the API.
    setItems((current) => [...current, created]);
  }

  const selectedItem = items.find((item) => item.id === selectedId);

  let content;
  if (selectedItem) {
    content = <ItemDetail item={selectedItem} onBack={() => setSelectedId(null)} />;
  } else {
    content = (
      <>
        <section className="card">
          <h2>
            All items
            {!loading && !error && <span className="count"> ({items.length})</span>}
          </h2>
          {loading && <Loading />}
          {!loading && error && <ErrorMessage message={error} onRetry={retry} />}
          {!loading && !error && <ItemList items={items} onSelect={setSelectedId} />}
        </section>
        <section className="card">
          <AddItemForm onAdd={handleAdd} />
        </section>
      </>
    );
  }

  return (
    <main className="app">
      <h1>Items</h1>
      {content}
    </main>
  );
}
