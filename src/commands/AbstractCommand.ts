import { Command } from './Command';

export abstract class AbstractCommand implements Command {
  public abstract execute(): void;
  public abstract undo(): void;

  public redo(): void {
    this.execute();
  }
}