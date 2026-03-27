import { Article } from '../models/article.model';

export const INITIAL_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'TypeScript',
    content:
      'TypeScript — язык программирования, который является надстройкой над JavaScript. Он добавляет к JavaScript дополнительный синтаксис для описания типов данных (числа, строки, булевы значения и т. д.), которые используются в переменных, функциях и объектах. TypeScript был создан командой разработчиков Microsoft в 2012 году как ответ на растущую сложность приложений на JavaScript.',
    createdAt: Date.now() - 86400000 * 3,
    annotations: [
      {
        id: 'a1',
        startOffset: 0,
        endOffset: 10,
        text: 'TypeScript',
        note: 'Популярный язык программирования от Microsoft',
        color: '#bfdbfe',
      },
    ],
  },
  {
    id: '2',
    title: 'Angular',
    content:
      'Angular — это мощная платформа для создания веб-приложений. Версия 20 привносит еще больше улучшений в производительность и упрощает работу с сигналами и Zoneless режимом.',
    createdAt: Date.now() - 86400000 * 2,
    annotations: [],
  },
];
