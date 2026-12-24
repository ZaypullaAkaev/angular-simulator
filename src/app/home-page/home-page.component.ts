import '../training';
import { Component, inject } from '@angular/core';
import { Color } from '../../enums/Color';
import { MessageService } from '../services/message.service';
import '../collection';
import { FormsModule } from '@angular/forms';
import { ITour } from '../../interfaces/ITour';
import { IBlog } from '../../interfaces/IBlog';
import { IService } from '../../interfaces/IService';
import { ILocation } from '../../interfaces/ILocation';
import { IParticipant } from '../../interfaces/IParticipant';
import { SERVICES } from '../constants/services.const';
import { LOCATIONS } from '../constants/locations.const';
import { PARTICIPANTS } from '../constants/participants.const';
import { TOURS } from '../constants/tours.const';
import { BLOGS } from '../constants/blogs.const';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { provideNativeDateAdapter } from '@angular/material/core';
import { LocalStorageService } from '../services/local-storage.service';
import { GalleryService } from '../services/gallery.service';

@Component({
  selector: 'app-home-page',
  imports: [FormsModule, MatFormFieldModule, MatDatepickerModule],
  providers: [provideNativeDateAdapter()],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {
  private readonly localStorageService = inject(LocalStorageService);
  private readonly messageService = inject(MessageService);
  private readonly galleryService = inject(GalleryService);

  readonly photos = this.galleryService.photos;

  readonly services: IService[] = SERVICES;
  readonly locations: ILocation[] = LOCATIONS;
  readonly participants: IParticipant[] = PARTICIPANTS;
  readonly tours: ITour[] = TOURS;
  readonly blogs: IBlog[] = BLOGS;

  selectedLocation: string = '';
  selectedParticipants: string = '';

  selectedStartDate: Date | null = null;
  selectedEndDate: Date | null = null;
  readonly minDate: Date = new Date();

  liveText: string = '';

  constructor() {
    console.log(this.isMainColor(Color.RED));
    this.lastVisitDate();
    this.numberVisits();
  }

  onSearchClick(): void {
    this.messageService.showInfo('Ищем лучшие туры...');
  }

  onProgramClick(): void {
    this.messageService.showWarn('Тормози, маршрут уточняется!');
  }

  onCostProgramClick(): void {
    this.messageService.showError('Прайс ушел в горы!');
  }

  onRatingClick(): void {
    this.messageService.showSuccess('Кавказские горы - топ!');
  }

  onBlogClick(): void {
    this.messageService.showInfo('Истории за хинкалом...');
  }

  onPinterestClick(): void {
    this.messageService.showError('Интернет в горах пропал!');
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
}
