import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { DocumentData } from '../document-viewer.model';

export class DocumentViewerService {
  getDocument(id: string): Observable<DocumentData> {
    const mockDocument: DocumentData = {
      name: 'test doc',
      pages: [
        { number: 1, imageUrl: 'pages/1.png' },
        { number: 2, imageUrl: 'pages/2.png' },
        { number: 3, imageUrl: 'pages/3.png' },
        { number: 4, imageUrl: 'pages/4.png' },
        { number: 5, imageUrl: 'pages/5.png' },
      ],
      annotations: [],
    };
    return of(mockDocument).pipe(delay(300));
  }
}
