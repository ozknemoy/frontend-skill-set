import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Task, User } from './models';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly http = inject(HttpClient);

  public getUser(id: number): Observable<User> {
    return this.http.get<User>(`/api/user/${id}`);
  }

  public getUserTasks(tasksId: number): Observable<Task[]> {
    return this.http.get<Task[]>(`/api/tasks/${tasksId}`);
  }
}
