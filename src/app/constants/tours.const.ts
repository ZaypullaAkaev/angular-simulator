import { ITour } from '../../interfaces/ITour';

export const TOURS: ITour[] = [
  {
    id: 1,
    image: '/images/tours/tours-lake-image.png',
    title: 'Озеро возле гор',
    description: 'романтическое приключение',
    rating: '4.9',
    price: 480,
  },
  {
    id: 2,
    image: '/images/tours/tours-night-image.png',
    title: 'Ночь в горах',
    description: 'в компании друзей',
    rating: '4.5',
    price: 500,
  },
  {
    id: 3,
    image: '/images/tours/tours-rock-image.png',
    title: 'Растяжка в горах',
    description: 'для тех, кто заботится о себе',
    rating: '5.0',
    price: 230,
  },
];
