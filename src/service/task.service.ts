// src/services/task.service.ts
import { TaskEntity, TaskStatus } from '../models/task.model';
import { findUserById, generateId, saveTask, tasks } from '../data/data';

export class TaskService {
    // 🔹 Create a task
    createTask(title: string, userId: number, description?: string): TaskEntity {
        const user = findUserById(userId);
        if (!user) throw new Error(`User with ID ${userId} not found`);

        const task = new TaskEntity(generateId(tasks), title, user, description);
        return saveTask(task);
    }

    // 🔹 Get all tasks (optionally filtered by status)
    getTasks(status?: TaskStatus) {
        return status ? tasks.filter((t) => t.status === status) : tasks;
    }

    // 🔹 Mark a task as completed
    completeTask(id: number): void {
        const task = tasks.find((t) => t.id === id);
        if (!task) throw new Error(`Task ${id} not found`);
        task.status = TaskStatus.COMPLETED;
    }
}
