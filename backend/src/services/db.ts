import { v4 as uuid } from 'uuid';

export interface User {
  id: string;
  email: string;
  passwordHash: string;
}

export interface TryOnRecord {
  id: string;
  userId: string;
  personImage: string;
  clothingImage: string;
  resultImage: string;
  createdAt: string;
}

const users: User[] = [];
const history: TryOnRecord[] = [];

export const db = {
  createUser(email: string, passwordHash: string) {
    const user = { id: uuid(), email, passwordHash };
    users.push(user);
    return user;
  },
  findUserByEmail(email: string) {
    return users.find((u) => u.email === email);
  },
  createHistory(record: Omit<TryOnRecord, 'id' | 'createdAt'>) {
    const entry = { ...record, id: uuid(), createdAt: new Date().toISOString() };
    history.unshift(entry);
    return entry;
  },
  listHistory(userId: string) {
    return history.filter((item) => item.userId === userId);
  },
  deleteHistory(userId: string, id: string) {
    const idx = history.findIndex((item) => item.userId === userId && item.id === id);
    if (idx >= 0) history.splice(idx, 1);
  }
};
