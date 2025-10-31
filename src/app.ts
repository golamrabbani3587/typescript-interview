// src/app.ts
import { TaskService } from './service/task.service';
import { withLogging } from './utils/helper';
import { TaskStatus } from './models/task.model';

const taskService = new TaskService();

// Wrap the method with logging
const loggedCreate = withLogging(taskService.createTask.bind(taskService));

// Create tasks
loggedCreate('Build TypeScript Project', 1);
loggedCreate('Write Documentation', 2);

// Print tasks
console.log('All Tasks:', taskService.getTasks());
console.log('Completed Tasks:', taskService.getTasks(TaskStatus.COMPLETED));

// Complete a task
taskService.completeTask(1);

console.log('After completion:', taskService.getTasks());
