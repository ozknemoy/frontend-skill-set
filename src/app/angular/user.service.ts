import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

import { User, Task } from './models';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  // private readonly _http = inject(HttpClient);

  getUser(id: number): Observable<User> {
    // return this._http.get<User>(`api/user/${id}`);
    return of({
      name: 'Дмитрий',
      tasksId: 2000,
      color: 'pink',
    }).pipe(delay(3000));
  }

  getUserTasks(tasksId: number): Observable<Task[]> {
    // return this._http.get<Task[]>(`api/tasks/${tasksId}`);
    return of(
      Array.from({ length: 100 }, (_, i) => ({
        title: `Task ${i + 1}`,
        id: i + 1,
      }))
    ).pipe(delay(3000));
  }
}
