import { Task } from './Task';

export class TaskList {
  private tasks: Map<string, Task> = new Map();

  public addTask(task: Task): void {
    this.tasks.set(task.id, task);
  }

  public removeTask(id: string): Task | undefined {
    const task = this.tasks.get(id);
    if (task) {
      this.tasks.delete(id);
    }
    return task;
  }

  public updateTask(id: string, updates: Partial<Task>): Task | undefined {
    const task = this.tasks.get(id);
    if (task) {
      const updated = { ...task, ...updates };
      this.tasks.set(id, updated);
      return updated;
    }
    return undefined;
  }

  public completeTask(id: string, completed: boolean = true): Task | undefined {
    const task = this.tasks.get(id);
    if (task) {
      task.completed = completed;
    }
    return task;
  }

  public getAllTasks(): Task[] {
    return Array.from(this.tasks.values());
  }
}