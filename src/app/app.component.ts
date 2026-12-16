import './training';
import { Component, signal, inject } from '@angular/core';
import { Color } from '../enums/Color';
import './collection';
import { FormsModule } from '@angular/forms';
import { ITour } from '../interfaces/ITour';
import { IBlog } from '../interfaces/IBlog';
import { IService } from '../interfaces/IService';
import { ILocation } from '../interfaces/ILocation';
import { IParticipant } from '../interfaces/IParticipant';
import { SERVICES } from './constants/services.const';
import { LOCATIONS } from './constants/locations.const';
import { PARTICIPANTS } from './constants/participants.const';
import { TOURS } from './constants/tours.const';
import { BLOGS } from './constants/blogs.const';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { provideNativeDateAdapter } from '@angular/material/core';
import { LocalStorageService } from './services/local-storage.service';
import { NgTemplateOutlet } from '@angular/common';
import { MessageService } from './services/message.service';
import { MessageType } from '../enums/message-type';

@Component({
  selector: 'app-root',
  imports: [FormsModule, MatFormFieldModule, MatDatepickerModule, NgTemplateOutlet],
  providers: [provideNativeDateAdapter()],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private readonly localStorageService = inject(LocalStorageService);
  private readonly messageService = inject(MessageService);
  readonly messages = this.messageService.messages;

  readonly companyName: string = 'РУМТИБЕТ';

  readonly services: IService[] = SERVICES;
  readonly locations: ILocation[] = LOCATIONS;
  readonly participants: IParticipant[] = PARTICIPANTS;
  readonly tours: ITour[] = TOURS;
  readonly blogs: IBlog[] = BLOGS;

  selectedLocation: string = '';
  selectedParticipants: string = '';

  readonly currentDate = signal<string>(new Date().toLocaleString());
  clickCount: number = 0;
  isDateMode: boolean = true;

  selectedStartDate: Date | null = null;
  selectedEndDate: Date | null = null;
  readonly minDate: Date = new Date();

  liveText: string = '';

  isLoading: boolean = false;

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
    this.localStorageService.setItem('lastTimeVisit', lastTimeVisit);
  }

  private numberVisits(): void {
    const savedCount: number | null = this.localStorageService.getItem<number>('visitCount');
    const currentCount: number = (savedCount ?? 0) + 1;
    this.localStorageService.setItem<number>('visitCount', currentCount);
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

  onCloseMessage(id: number): void {
    this.messageService.closeMessage(id);
  }

  onConsultClick(): void {
    this.messageService.consult();
  }

  onSearchClick(): void {
    this.messageService.search();
  }

  onProgramClick(): void {
    this.messageService.program();
  }

  onCostProgramClick(): void {
    this.messageService.costProgram();
  }

  onRatingClick(): void {
    this.messageService.rating();
  }

  onBlogClick(): void {
    this.messageService.blog();
  }
}
