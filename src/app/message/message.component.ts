import { Component, inject } from '@angular/core';
import { MessageService } from '../services/message.service';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-message',
  imports: [NgTemplateOutlet],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {
  private readonly messageService = inject(MessageService);

  readonly messages = this.messageService.messages;

  onCloseMessage(id: number): void {
    this.messageService.closeMessage(id);
  }
}
