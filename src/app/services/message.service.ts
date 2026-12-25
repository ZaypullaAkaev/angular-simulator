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

  closeMessage(id: number): void {
    this.messageStatus.update((msg) => msg.filter((item) => item.id !== id));
  }

  showSuccess(text: string): void {
    this.addMessage(text, MessageType.Success);
  }

  showInfo(text: string): void {
    this.addMessage(text, MessageType.Info);
  }

  showWarn(text: string): void {
    this.addMessage(text, MessageType.Warn);
  }

  showError(text: string): void {
    this.addMessage(text, MessageType.Error);
  }

  private addMessage(text: string, type: MessageType): void {
    const id: number = this.nextId++;
    this.messageStatus.update((msg) => [{ id, text, type }, ...msg]);
    setTimeout(() => this.closeMessage(id), 5000);
  }
}
