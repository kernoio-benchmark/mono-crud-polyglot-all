import express from 'express';
import postgres from 'postgres';
import { drizzle } from 'drizzle-orm/postgres-js';
import { eq } from 'drizzle-orm';
import { items } from '../drizzle/schema';

const client = postgres(process.env.DATABASE_URL!);
const db = drizzle(client);

// Create table if not exists on startup
await client`
  CREATE TABLE IF NOT EXISTS items (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
  )
`;

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.get('/items', async (_req, res) => {
  const result = await db.select().from(items);
  res.json(result);
});

app.post('/items', async (req, res) => {
  const { name, description } = req.body;
  if (!name) return res.status(400).json({ error: 'name is required' });
  const [item] = await db.insert(items).values({ name, description }).returning();
  res.status(201).json(item);
});

app.get('/items/:id', async (req, res) => {
  const [item] = await db.select().from(items).where(eq(items.id, Number(req.params.id)));
  if (!item) return res.status(404).json({ error: 'not found' });
  res.json(item);
});

app.put('/items/:id', async (req, res) => {
  const { name, description } = req.body;
  const [item] = await db.update(items)
    .set({ name, description })
    .where(eq(items.id, Number(req.params.id)))
    .returning();
  if (!item) return res.status(404).json({ error: 'not found' });
  res.json(item);
});

app.delete('/items/:id', async (req, res) => {
  const [item] = await db.delete(items)
    .where(eq(items.id, Number(req.params.id)))
    .returning();
  if (!item) return res.status(404).json({ error: 'not found' });
  res.status(204).send();
});

app.listen(3000, () => console.log('Server running on port 3000'));
