import { Injectable } from '@angular/core';
import { IGallery } from '../../interfaces/IGallery';

@Injectable({
  providedIn: 'root',
})
export class GalleryService {
  readonly photos: IGallery[] = [
    {
      id: 1,
      src: '/images/gallery/balloon-image.png',
      alt: 'balloon',
      isWide: true,
    },
    {
      id: 2,
      src: '/images/gallery/camera-image.png',
      alt: 'camera',
    },
    {
      id: 3,
      src: '/images/gallery/sail-image.png',
      alt: 'sail',
    },
    {
      id: 4,
      src: '/images/gallery/coast-image.png',
      alt: 'coast',
    },
    {
      id: 5,
      src: '/images/gallery/canyon-image.png',
      alt: 'canyon',
      isWide: true,
    },
    {
      id: 6,
      src: '/images/gallery/notebook-image.png',
      alt: 'notebook',
    },
  ];
}
