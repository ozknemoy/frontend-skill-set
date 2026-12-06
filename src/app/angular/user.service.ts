import { Injectable } from '@angular/core';
import { User, Task } from './models';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  getUser(id: number): Observable<User> {
    if (id <= 0) {
      return new Observable<User>((observer) => {
        setTimeout(() => observer.error(new Error(`Invalid user id: ${id}`)), 0);
      });
    }

    return of({
      name: 'Дмитрий',
      tasksId: 2000,
      color: 'pink',
    }).pipe(delay(3000));
  }

  getUserTasks(tasksId: number): Observable<Task[]> {
    if (tasksId <= 0) {
      return new Observable<Task[]>((observer) => {
        setTimeout(() => observer.error(new Error(`Invalid tasks id: ${tasksId}`)), 0);
      });
    }

    return of(
      Array.from({ length: 100 }, (_, i) => ({
        title: `Task ${i + 1}`,
        id: i + 1,
      }))
    ).pipe(delay(3000));
  }
}
