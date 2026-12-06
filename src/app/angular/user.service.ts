import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs';
import { Task, User } from './models';

const MOCK_DELAY_MS = 3000;

@Injectable({ providedIn: 'root' })
export class UserService {
  getUser(id: number): Observable<User> {
    const users: Record<number, User> = {
      1: { name: 'Дмитрий', tasksId: 2000, color: 'pink' },
      2: { name: 'Анна', tasksId: 2001, color: 'lightblue' },
    };

    const user = users[id];
    if (!user) {
      return throwError(() => new Error(`User ${id} not found`));
    }

    return of(user).pipe(delay(MOCK_DELAY_MS));
  }

  getUserTasks(tasksId: number): Observable<Task[]> {
    const tasks = Array.from({ length: 100 }, (_, i) => ({
      id: i + 1,
      title: `Task #${tasksId} — ${i + 1}`,
    })) satisfies Task[];

    return of(tasks).pipe(delay(MOCK_DELAY_MS));
  }
}
