import './training';
import { Component } from '@angular/core';
import { Color } from '../enums/Color';
import './collection';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  companyName: string = 'Р У М Т И Б Е Т';

  constructor() {
    console.log(this.isMainColor(Color.RED));
    this.lastVisitDate();
    this.numberVisits();
  }

  isMainColor(color: Color): boolean {
    return color === Color.RED || color === Color.GREEN || color === Color.BLUE;
  }

  lastVisitDate(): void {
    const lastTimeVisit: string = new Date().toLocaleString();
    localStorage.setItem('lastTimeVisit', lastTimeVisit);
  }

  numberVisits(): void {
    const savedCount: string | null = localStorage.getItem('visitCount');
    const currentCount: number = Number(savedCount) + 1;
    localStorage.setItem('visitCount', String(currentCount));
    console.log('visitCount', currentCount);
  }
}
