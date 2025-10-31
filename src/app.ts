import express from 'express';
import { randomUUID } from 'crypto';
import { db } from './db';

const app = express();
app.use(express.json());

// List users
app.get('/users', (req, res) => {
  const users = db.getUsers();
  res.json(users);
});

// Get user by id
app.get('/users/:id', (req, res) => {
  const user = db.getUserById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// Create user
app.post('/users', (req, res) => {
  const { name, email } = req.body as { name?: string; email?: string };
  if (!name || !email) return res.status(400).json({ message: 'name and email required' });

  const newUser = { id: randomUUID(), name, email };
  db.createUser(newUser);
  res.status(201).json(newUser);
});

// Update user
app.put('/users/:id', (req, res) => {
  const { name, email } = req.body as { name?: string; email?: string };
  const updated = db.updateUser(req.params.id, { name, email });
  if (!updated) return res.status(404).json({ message: 'User not found' });
  res.json(updated);
});

// Delete user
app.delete('/users/:id', (req, res) => {
  const ok = db.deleteUser(req.params.id);
  if (!ok) return res.status(404).json({ message: 'User not found' });
  res.status(204).send();
});

// Root
app.get('/', (req, res) => res.send({ status: 'ok', routes: ['/users'] }));

export default app;
