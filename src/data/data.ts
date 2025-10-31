// src/data/data.ts
import { User } from '../models/user.model';
import { Task } from '../models/task.model';

// 🔹 Initial dummy users
export const users: User[] = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' },
];

// 🔹 Task collection
export const tasks: Task[] = [];

// 🔹 Utility to find a user by ID
export function findUserById(id: number): User | undefined {
    return users.find((u) => u.id === id);
}

// 🔹 Generate unique IDs using generics
export function generateId<T extends { id: number }>(collection: T[]): number {
    return collection.length ? Math.max(...collection.map((i) => i.id)) + 1 : 1;
}

// 🔹 Save a new task
export function saveTask<T extends Task>(task: T): T {
    tasks.push(task);
    return task;
}

// 🔹 Clear all tasks (useful for testing)
export function resetData(): void {
    tasks.length = 0;
}
