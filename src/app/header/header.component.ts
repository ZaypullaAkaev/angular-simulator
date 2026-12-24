import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MessageService } from '../services/message.service';
import { INavItem } from '../../interfaces/INavItem';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  private readonly messageService = inject(MessageService);

  readonly companyName: string = 'РУМТИБЕТ';
  readonly currentDate = signal<string>(new Date().toLocaleString());
  readonly navItems: INavItem[] = [
    { label: 'Главная', path: '/', exact: true },
    { label: 'Пользователи', path: '/users', exact: false },
  ];
  clickCount: number = 0;
  isDateMode: boolean = true;

  constructor() {
    this.startDateTimer();
  }

  increment(): void {
    this.clickCount++;
  }

  decrement(): void {
    if (this.clickCount > 0) {
      this.clickCount--;
    }
  }

  toggleTimer(): void {
    this.isDateMode = !this.isDateMode;
  }

  onConsultClick(): void {
    this.messageService.showSuccess('Заявка принята, брат!');
  }

  private startDateTimer(): void {
    setInterval(() => {
      this.currentDate.set(new Date().toLocaleString());
    }, 1000);
  }
}
