import { Injectable } from '@angular/core';
import { User, Task } from './models';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor() {}
  // private _http: HttpClient

  public getUser(id: number): Observable<User> {
    // return this._http.get('api/user/' + id);
    return new Observable((observer) => {
      setTimeout(() => {
        observer.next({
          name: 'Дмитрий',
          tasksId: 2000,
          color: 'pink',
        });
        observer.complete();
      }, 3000);
    });
  }

  public getUserTasks(tasksId: number): Observable<Task[]> {
    // return this._http.get('api/tasks/' + tasksId);
    return new Observable((observer) => {
      setTimeout(() => {
        observer.next(
          new Array(100).fill(null).map((_, i) => ({
            title: `Task ${i + 1}`,
            id: i + 1,
          }))
        );
        observer.complete();
        // observer.error('Not found');
      }, 3000);
    });
  }
}
