// Mock API used during development (`npm run dev`).
// Keeps items in memory so added items survive until the page is reloaded.
import { http, HttpResponse, delay } from 'msw';

let items = [
  { id: 1, name: 'Notebook', price: 3.5 },
  { id: 2, name: 'Pen', price: 1.25 },
  { id: 3, name: 'Backpack', price: 24.99 }
];

export const handlers = [
  http.get('/api/items', async () => {
    await delay(500); // simulate network latency so the loading state is visible
    return HttpResponse.json(items);
  }),

  http.post('/api/items', async ({ request }) => {
    const body = await request.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    if (!name) {
      return HttpResponse.json({ error: 'Name is required' }, { status: 400 });
    }
    const nextId = items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
    const created = { ...body, id: nextId, name };
    items = [...items, created];
    await delay(300);
    return HttpResponse.json(created, { status: 201 });
  })
];
