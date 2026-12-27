import { Injectable } from '@angular/core';
import { defer, Observable, of, throwError } from 'rxjs';
import { catchError, delay, map } from 'rxjs/operators';
import { User, Task } from './models';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  getUser(id: number): Observable<User> {
    return defer(() => {
      // TODO: replace with HttpClient call
      // return this._http.get<User>(`api/user/${id}`);
      const mockUser: User = {
        name: 'Дмитрий',
        tasksId: 2000,
        color: 'pink',
      };
      return of(mockUser).pipe(delay(3000));
    }).pipe(
      catchError((error) =>
        throwError(() => new Error(`Failed to fetch user: ${error}`))
      )
    );
  }

  getUserTasks(tasksId: number): Observable<Task[]> {
    return defer(() => {
      // TODO: replace with HttpClient call
      // return this._http.get<Task[]>(`api/tasks/${tasksId}`);
      const mockTasks: Task[] = Array.from({ length: 100 }, (_, i) => ({
        title: `Task ${i + 1}`,
        id: i + 1,
      }));
      return of(mockTasks).pipe(delay(3000));
    }).pipe(
      catchError((error) =>
        throwError(() => new Error(`Failed to fetch tasks: ${error}`))
      )
    );
  }
}
