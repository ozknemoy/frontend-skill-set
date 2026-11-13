import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { User, Task } from './models';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  // private readonly http = inject(HttpClient);

  getUser(id: number): Observable<User> {
    // return this.http.get<User>(`api/user/${id}`);
    const mockUser: User = { name: 'Дмитрий', tasksId: 2000, color: 'pink' };
    return of(mockUser).pipe(delay(3000));
  }

  getUserTasks(tasksId: number): Observable<Task[]> {
    // return this.http.get<Task[]>(`api/tasks/${tasksId}`);
    const mockTasks: Task[] = Array.from({ length: 100 }, (_, i) => ({
      title: `Task ${i + 1}`,
      id: i + 1,
    }));
    return of(mockTasks).pipe(delay(3000));
  }
}
