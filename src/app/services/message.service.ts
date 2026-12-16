import { Injectable, signal } from '@angular/core';
import { IMessage } from '../../interfaces/IMessage';
import { MessageType } from '../../enums/message-type';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  private readonly messageStatus = signal<IMessage[]>([]);
  private nextId: number = 1;

  readonly messages = this.messageStatus.asReadonly();

  addMessage(text: string, type: MessageType): void {
    const id: number = this.nextId++;
    this.messageStatus.update((msg) => [{ id, text, type }, ...msg]);
    setTimeout(() => this.closeMessage(id), 5000);
  }

  closeMessage(id: number): void {
    this.messageStatus.update((msg) => msg.filter((item) => item.id !== id));
  }

  consult(): void {
    this.addMessage('Заявка принята, брат!', MessageType.Success);
  }

  search(): void {
    this.addMessage('Ищем лучшие туры...', MessageType.Info);
  }

  program(): void {
    this.addMessage('Тормози, маршрут уточняется!', MessageType.Warn);
  }

  costProgram(): void {
    this.addMessage('Прайс ушел в горы!', MessageType.Error);
  }

  rating(): void {
    this.addMessage('Кавказские горы - топ!', MessageType.Success);
  }

  blog(): void {
    this.addMessage('Истории за хинкалом...', MessageType.Info);
  }
}
