import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import type { Task, User } from './models';
import { UserService } from './user.service';

interface UserState {
  readonly user: User | null;
  readonly tasks: readonly Task[];
  readonly loading: boolean;
  readonly error: string | null;
}

const INITIAL_STATE: UserState = {
  user: null,
  tasks: [],
  loading: false,
  error: null,
};

@Component({
  selector: 'user',
  standalone: true,
  providers: [UserService],
  imports: [UpperCasePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let view = state();

    @if (view.user; as user) {
      <h1 [style.background]="user.color">{{ user.name | uppercase }}</h1>
      <ul>
        @for (task of view.tasks; track task.id) {
          <li>{{ task.title }}</li>
        }
      </ul>
    }

    @if (view.loading) {
      <p role="status">Загрузка...</p>
    } @else if (view.error) {
      <p role="alert">{{ view.error }}</p>
    } @else if (!view.user) {
      <p>Выберите пользователя.</p>
    } @else if (view.tasks.length === 0) {
      <p>Задач пока нет.</p>
    }
  `,
})
export class UserComponent {
  readonly userId = input<number>(1);

  private readonly userService = inject(UserService);

  protected readonly state = toSignal(
    toObservable(this.userId).pipe(
      switchMap((userId) => {
        if (userId === undefined) {
          return of(INITIAL_STATE);
        }

        return this.userService.getUser(userId).pipe(
          switchMap((user) =>
            this.userService.getUserTasks(user.tasksId).pipe(
              map((tasks): UserState => ({ user, tasks, loading: false, error: null })),
              startWith<UserState>({ user, tasks: [], loading: true, error: null }),
              catchError(() =>
                of<UserState>({
                  user,
                  tasks: [],
                  loading: false,
                  error: 'Не удалось загрузить задачи.',
                }),
              ),
            ),
          ),
          startWith<UserState>({ ...INITIAL_STATE, loading: true }),
          catchError(() =>
            of<UserState>({ ...INITIAL_STATE, error: 'Не удалось загрузить пользователя.' }),
          ),
        );
      }),
    ),
    { initialValue: INITIAL_STATE },
  );
}

export { UserComponent as userBeforeComponent };
export default UserComponent;
