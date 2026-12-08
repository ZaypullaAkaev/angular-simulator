import './training';
import { Component, signal } from '@angular/core';
import { Color } from '../enums/Color';
import './collection';
import { IService } from '../interfaces/IService';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  readonly companyName: string = 'РУМТИБЕТ';

  readonly services: IService[] = [
    {
      icon: '/images/group-icon.svg',
      title: 'Опытный гид',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    },
    {
      icon: '/images/safety-icon.svg',
      title: 'Безопасный поход',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    },
    {
      icon: '/images/price-icon.svg',
      title: 'Лояльные цены',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    },
  ];

  selectedLocation: string = '';
  selectedDate: string = '';
  selectedParticipants: string = '';

  readonly currentDate = signal<string>(new Date().toLocaleString());
  clickCount: number = 0;
  isDateMode: boolean = true;

  liveText: string = '';

  isLoading: boolean = true;

  private timeoutId: ReturnType<typeof setTimeout> | null = null;
  private intervalId: ReturnType<typeof setInterval> | null = null;

  constructor() {
    console.log(this.isMainColor(Color.RED));
    this.lastVisitDate();
    this.numberVisits();
    this.initLoader();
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

  private isMainColor(color: Color): boolean {
    return color === Color.RED || color === Color.GREEN || color === Color.BLUE;
  }

  private lastVisitDate(): void {
    const lastTimeVisit: string = new Date().toLocaleString();
    localStorage.setItem('lastTimeVisit', lastTimeVisit);
  }

  private numberVisits(): void {
    const savedCount: string | null = localStorage.getItem('visitCount');
    const currentCount: number = Number(savedCount) + 1;
    localStorage.setItem('visitCount', String(currentCount));
    console.log('visitCount', currentCount);
  }

  private startDateTimer(): void {
    this.intervalId = setInterval(() => {
      this.currentDate.set(new Date().toLocaleString());
    }, 1000);
  }

  private initLoader(): void {
    this.timeoutId = setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }
}
