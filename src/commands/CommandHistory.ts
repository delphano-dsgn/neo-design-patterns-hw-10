import { Command } from './Command';

export class CommandHistory {
  private commands: Command[] = [];
  private currentIndex: number = -1;

  public executeCommand(command: Command): void {
    command.execute();

    // Якщо ми зробили кілька undo, а потім виконали нову команду — очищуємо історію після поточного індексу
    if (this.currentIndex < this.commands.length - 1) {
      this.commands.splice(this.currentIndex + 1);
    }

    this.commands.push(command);
    this.currentIndex = this.commands.length - 1;
  }

  public undo(): void {
    if (this.currentIndex >= 0) {
      this.commands[this.currentIndex].undo();
      this.currentIndex--;
    }
  }

  public redo(): void {
    if (this.currentIndex < this.commands.length - 1) {
      this.currentIndex++;
      this.commands[this.currentIndex].redo();
    }
  }
}