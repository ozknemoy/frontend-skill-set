import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from './user.service';
import { User, Task } from './models';

@Component({
  selector: 'user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [style.background]="_user?.color" class="user-container">
      @if (_loading) {
        <p>Загрузка...</p>
      } @else if (_error) {
        <p class="error">{{ _error }}</p>
      } @else if (_user) {
        <h1 id="username">{{ _user.name | uppercase }}</h1>
        <ul>
          @if (_tasksLoading) {
            <li>Загрузка задач...</li>
          } @else {
            @for (task of _tasks; track task.id) {
              <li>{{ task.title }}</li>
            }
          }
        </ul>
      }
    </div>
  `,
  styles: [
    `
      .user-container {
        padding: 16px;
        border: 1px solid #ccc;
        border-radius: 8px;
      }
      .error {
        color: red;
      }
    `,
  ],
})
export default class UserComponent {
  protected _user: User | null = null;
  protected _tasks: Task[] = [];
  protected _loading = false;
  protected _tasksLoading = false;
  protected _error: string | null = null;

  constructor(private readonly _userService: UserService) {}

  ngOnInit(): void {
    this.loadUser();
  }

  private loadUser(): void {
    this._loading = true;
    this._error = null;

    this._userService.getUser(1).subscribe({
      next: (user: User) => {
        this._user = user;
        this._loading = false;
        this.loadTasks(user.tasksId);
      },
      error: (err: Error) => {
        this._error = err.message;
        this._loading = false;
      },
    });
  }

  private loadTasks(tasksId: number): void {
    this._tasksLoading = true;

    this._userService.getUserTasks(tasksId).subscribe({
      next: (tasks: Task[]) => {
        this._tasks = tasks;
        this._tasksLoading = false;
      },
      error: (err: Error) => {
        this._error = err.message;
        this._tasksLoading = false;
      },
    });
  }
}
