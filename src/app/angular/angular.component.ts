import { Component, ChangeDetectionStrategy, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { UpperCasePipe } from '@angular/common';
import { switchMap, map, catchError, of } from 'rxjs';
import { UserService } from './user.service';
import { User, Task } from './models';

interface UserViewModel {
  user: User;
  tasks: Task[];
}

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [UpperCasePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (vm(); as data) {
      <h1 [style.backgroundColor]="data.user.color">
        {{ data.user.name | uppercase }}
      </h1>

      <ul>
        @for (task of data.tasks; track task.id) {
          <li>{{ task.title }}</li>
        } @empty {
          <li>Нет задач</li>
        }
      </ul>
    } @else {
      <p>Загрузка данных...</p>
    }
  `,
})
export class UserComponent {
  private readonly userService = inject(UserService);

  // Используем Signal Input (Angular 17.1+)
  public readonly userId = input.required<number>();

  // Преобразуем Signal в Observable для асинхронных операций
  private readonly vm$ = toObservable(this.userId).pipe(
    switchMap((id) => this.userService.getUser(id)),
    switchMap((user) =>
      this.userService
        .getUserTasks(user.tasksId)
        .pipe(map((tasks): UserViewModel => ({ user, tasks }))),
    ),
    catchError((error) => {
      console.error('Ошибка при загрузке пользователя:', error);
      return of(null);
    }),
  );

  // Преобразуем обратно в сигнал для легкого использования в шаблоне
  public readonly vm = toSignal(this.vm$, { initialValue: null });
}
