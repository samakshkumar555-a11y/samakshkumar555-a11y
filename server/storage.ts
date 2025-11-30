import { type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

export interface Order {
  id: string;
  name: string;
  phone: string;
  address: string;
  quantity: number;
  productName: string;
  totalAmount: number;
  timestamp: string;
}

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createOrder(order: Omit<Order, 'id' | 'timestamp'>): Promise<Order>;
  getOrders(): Promise<Order[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private orders: Map<string, Order>;

  constructor() {
    this.users = new Map();
    this.orders = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createOrder(order: Omit<Order, 'id' | 'timestamp'>): Promise<Order> {
    const id = randomUUID();
    const timestamp = new Date().toISOString();
    const newOrder: Order = { ...order, id, timestamp };
    this.orders.set(id, newOrder);
    return newOrder;
  }

  async getOrders(): Promise<Order[]> {
    return Array.from(this.orders.values());
  }
}

export const storage = new MemStorage();
