import { AbstractCommand } from './AbstractCommand';
import { TaskList } from '../models/TaskList';

export class CompleteTaskCommand extends AbstractCommand {
  private previousCompletedStatus: boolean = false;

  constructor(
    private taskList: TaskList, 
    private taskId: string, 
    private completed: boolean
  ) {
    super();
  }

  public execute(): void {
    const currentTask = this.taskList.getAllTasks().find(t => t.id === this.taskId);
    if (currentTask) {
      // Зберігаємо попередній статус виконання
      this.previousCompletedStatus = currentTask.completed;
      this.taskList.completeTask(this.taskId, this.completed);
    }
  }

  public undo(): void {
    // Відновлюємо попередній статус виконання
    this.taskList.completeTask(this.taskId, this.previousCompletedStatus);
  }
}