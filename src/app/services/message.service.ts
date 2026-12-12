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
}
