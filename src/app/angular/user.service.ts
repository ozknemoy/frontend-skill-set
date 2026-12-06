import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, defer, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { User, Task } from './models';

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
  // Раскомментировать при переходе на реальный API:
  // private readonly http = inject(HttpClient);

  getUser(id: number): Observable<User> {
    // return this.http.get<User>(`api/user/${id}`);

    return defer(() => of(MOCK_USER).pipe(delay(MOCK_DELAY_MS)));
  }

  getUserTasks(tasksId: number): Observable<Task[]> {
    // return this.http.get<Task[]>(`api/tasks/${tasksId}`);

    return defer(() => of(this.createMockTasks()).pipe(delay(MOCK_DELAY_MS)));
  }

  private createMockTasks(): Task[] {
    return Array.from({ length: MOCK_TASKS_COUNT }, (_, i) => ({
      id: i + 1,
      title: `Task ${i + 1}`,
    }));
  }
}
