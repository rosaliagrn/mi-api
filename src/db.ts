import fs from 'fs';
import { join } from 'path';

const DB_PATH = join(process.cwd(), 'db.json');

type DB = {
  users: Array<{ id: string; name: string; email: string }>;
};

function readDB(): DB {
  try {
    if (!fs.existsSync(DB_PATH)) {
      const initial: DB = { users: [] };
      fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2));
      return initial;
    }
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(raw) as DB;
  } catch (err) {
    console.error('Error leyendo DB:', err);
    return { users: [] };
  }
}

function writeDB(db: DB) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

export const db = {
  getUsers(): DB['users'] {
    return readDB().users;
  },
  getUserById(id: string) {
    return readDB().users.find(u => u.id === id) ?? null;
  },
  createUser(user: { id: string; name: string; email: string }) {
    const d = readDB();
    d.users.push(user);
    writeDB(d);
    return user;
  },
  updateUser(id: string, patch: Partial<{ name: string; email: string }>) {
    const d = readDB();
    const idx = d.users.findIndex(u => u.id === id);
    if (idx === -1) return null;
    d.users[idx] = { ...d.users[idx], ...patch };
    writeDB(d);
    return d.users[idx];
  },
  deleteUser(id: string) {
    const d = readDB();
    const idx = d.users.findIndex(u => u.id === id);
    if (idx === -1) return false;
    d.users.splice(idx, 1);
    writeDB(d);
    return true;
  }
};
