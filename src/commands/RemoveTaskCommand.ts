import { AbstractCommand } from './AbstractCommand';
import { TaskList } from '../models/TaskList';
import { Task } from '../models/Task';

export class RemoveTaskCommand extends AbstractCommand {
  private removedTask: Task | undefined;

  constructor(private taskList: TaskList, private taskId: string) {
    super();
  }

  public execute(): void {
    // Видаляємо задачу і зберігаємо її резервну копію всередині об'єкта команди
    this.removedTask = this.taskList.removeTask(this.taskId);
  }

  public undo(): void {
    // Якщо задача раніше існувала, повертаємо її на місце
    if (this.removedTask) {
      this.taskList.addTask(this.removedTask);
    }
  }
}