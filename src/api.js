// Small wrapper around the Items JSON API.
// Base endpoint: /api/items (mocked by MSW in tests and in `npm run dev`).

const API_URL = '/api/items';

async function handleResponse(res) {
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  return res.json();
}

export async function fetchItems(signal) {
  const res = await fetch(API_URL, { signal });
  return handleResponse(res);
}

export async function createItem(item) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item)
  });
  return handleResponse(res);
}
