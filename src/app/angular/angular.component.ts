import { UpperCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Observable, catchError, map, of, startWith, switchMap } from 'rxjs';
import { Task, User } from './models';
import { UserService } from './user.service';

type ViewState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; user: User; tasks: Task[] };

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [UpperCasePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (state(); as state) {
      @switch (state.status) {
        @case ('loading') {
          <p role="status">Загрузка…</p>
        }
        @case ('error') {
          <p role="alert">Не удалось загрузить данные</p>
        }
        @case ('success') {
          <h1 [style.background]="state.user.color">
            {{ state.user.name | uppercase }}
          </h1>
          <ul>
            @for (task of state.tasks; track task.id) {
              <li>{{ task.title }}</li>
            } @empty {
              <li>Задач нет</li>
            }
          </ul>
        }
      }
    }
  `,
})
export class UserComponent {
  private readonly userService = inject(UserService);

  readonly userId = input.required<number>();

  protected readonly state = toSignal(
    toObservable(this.userId).pipe(switchMap((id) => this.loadState(id))),
    { initialValue: { status: 'loading' } as ViewState },
  );

  private loadState(userId: number): Observable<ViewState> {
    return this.userService.getUser(userId).pipe(
      switchMap((user) =>
        this.userService
          .getUserTasks(user.tasksId)
          .pipe(map((tasks): ViewState => ({ status: 'success', user, tasks }))),
      ),
      startWith<ViewState>({ status: 'loading' }),
      catchError(() => of<ViewState>({ status: 'error' })),
    );
  }
}
