import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { User, Task } from './models';

const API_URL = 'api';
const MOCK_DELAY_MS = 3000;
const MOCK_TASKS_COUNT = 100;
const MOCK_TASKS_ID = 2000;

const MOCK_USER: User = {
  name: 'Дмитрий',
  tasksId: MOCK_TASKS_ID,
  color: 'pink',
};

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);

  getUser(id: number): Observable<User> {
    // return this.http.get<User>(`${API_URL}/user/${id}`);
    return this.mock(MOCK_USER);
  }

  getUserTasks(tasksId: number): Observable<Task[]> {
    // return this.http.get<Task[]>(`${API_URL}/tasks/${tasksId}`);
    return this.mock(this.createMockTasks());
  }

  /** Возвращает «моковый» ответ с искусственной задержкой. */
  private mock<T>(data: T): Observable<T> {
    return of(data).pipe(delay(MOCK_DELAY_MS));
  }

  private createMockTasks(): Task[] {
    return Array.from({ length: MOCK_TASKS_COUNT }, (_, i) => ({
      id: i + 1,
      title: `Task ${i + 1}`,
    }));
  }
}
