import './training';
import { Component, signal } from '@angular/core';
import { Color } from '../enums/Color';
import './collection';
import { IService } from '../interfaces/IService';
import { FormsModule } from '@angular/forms';
import { ITour } from '../interfaces/ITour';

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

  readonly tours: ITour[] = [
    {
      id: 1,
      image: '/images/tours/tours-lake-image.png',
      title: 'Озеро возле гор',
      description: 'романтическое приключение',
      rating: 4.9,
      price: 480,
    },
    {
      id: 2,
      image: '/images/tours/tours-night-image.png',
      title: 'Ночь в горах',
      description: 'в компании друзей',
      rating: 4.5,
      price: 500 ,
    },
    {
      id: 3,
      image: '/images/tours/tours-rock-image.png',
      title: 'Растяжка в горах',
      description: 'для тех, кто забоится о себе',
      rating: 5.0,
      price: 230,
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
