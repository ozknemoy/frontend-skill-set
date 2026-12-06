import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { User, Task } from './models';

const MOCK_DELAY = 3000;

const MOCK_USER: User = {
  name: 'Дмитрий',
  tasksId: 2000,
  color: 'pink',
};

const MOCK_TASKS: Task[] = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  title: `Task ${i + 1}`,
}));

@Injectable({ providedIn: 'root' })
export class UserService {
  getUser(): Observable<User> {
    return of(MOCK_USER).pipe(delay(MOCK_DELAY));
  }

  getUserTasks(): Observable<Task[]> {
    return of(MOCK_TASKS).pipe(delay(MOCK_DELAY));
    // Симуляция ошибки вместо закомментированного observer.error:
    // return throwError(() => new Error('Not found')).pipe(delay(MOCK_DELAY));
  }
}
