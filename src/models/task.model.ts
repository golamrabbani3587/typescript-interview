// src/models/task.model.ts
import { User } from './user.model';

// 🔹 Enum for task status — ensures type safety
export enum TaskStatus {
    PENDING = 'pending',
    IN_PROGRESS = 'in_progress',
    COMPLETED = 'completed',
}

// 🔹 Interface for the task object
export interface Task {
    id: number;
    title: string;
    description?: string; // optional field
    status: TaskStatus;
    assignedTo: User;
    createdAt: Date;
}

// 🔹 Class for creating new task instances
export class TaskEntity implements Task {
    readonly id: number; // cannot be changed after creation
    title: string;
    description?: string;
    status: TaskStatus = TaskStatus.PENDING;
    assignedTo: User;
    createdAt: Date = new Date();

    constructor(id: number, title: string, user: User, description?: string) {
        this.id = id;
        this.title = title;
        this.assignedTo = user;
        this.description = description;
    }
}
