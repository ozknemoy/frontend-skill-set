import { Injectable } from '@angular/core';
import { Observable, map, timer } from 'rxjs';
import { Task, User } from './models';

const MOCK_DELAY_MS = 3000;
const MOCK_TASKS_COUNT = 100;

@Injectable({ providedIn: 'root' })
export class UserService {
  // При переходе на реальный API:
  // private readonly http = inject(HttpClient);

  getUser(id: number): Observable<User> {
    // return this.http.get<User>(`api/user/${id}`);
    return this.mockRequest({
      name: 'Дмитрий',
      tasksId: 2000,
      color: 'pink',
    });
  }

  getUserTasks(tasksId: number): Observable<Task[]> {
    // return this.http.get<Task[]>(`api/tasks/${tasksId}`);
    return this.mockRequest(
      Array.from({ length: MOCK_TASKS_COUNT }, (_, i) => ({
        id: i + 1,
        title: `Task ${i + 1}`,
      })),
    );
  }

  private mockRequest<T>(response: T): Observable<T> {
    return timer(MOCK_DELAY_MS).pipe(map(() => response));
  }
}
