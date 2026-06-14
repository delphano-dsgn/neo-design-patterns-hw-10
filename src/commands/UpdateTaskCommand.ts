import { AbstractCommand } from './AbstractCommand';
import { TaskList } from '../models/TaskList';
import { Task } from '../models/Task';

export class UpdateTaskCommand extends AbstractCommand {
  private previousState: Partial<Task> = {};

  constructor(
    private taskList: TaskList, 
    private taskId: string, 
    private updates: Partial<Task>
  ) {
    super();
  }

  public execute(): void {
    // Знаходимо поточну задачу у списку до моменту її модифікації
    const currentTask = this.taskList.getAllTasks().find(t => t.id === this.taskId);
    if (currentTask) {
      // Запам'ятовуємо старі значення саме тих полів, які ми збираємось оновити
      const keys = Object.keys(this.updates) as (keyof Task)[];
      for (const key of keys) {
        (this.previousState as any)[key] = currentTask[key];
      }
      this.taskList.updateTask(this.taskId, this.updates);
    }
  }

  public undo(): void {
    // Повертаємо старі збережені значення полів назад
    if (Object.keys(this.previousState).length > 0) {
      this.taskList.updateTask(this.taskId, this.previousState);
    }
  }
}