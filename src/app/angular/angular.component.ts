import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { UpperCasePipe } from '@angular/common';
import { filter, switchMap } from 'rxjs';
import { UserService } from './user.service';
import { Task, User } from './models';

@Component({
  selector: 'app-user',
  standalone: true,
  providers: [UserService],
  imports: [UpperCasePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1 id="username" [style.background]="user()?.color">
      {{ user()?.name | uppercase }}
    </h1>

    <ul>
      @for (task of tasks(); track task.id) {
        <li>{{ task.title }}</li>
      }
    </ul>
  `,
})
export class UserComponent {
  private readonly userService = inject(UserService);

  // компилятор не даст забыть передать userId
  readonly userId = input.required<number>();

  // Signal<User | undefined>
  readonly user = toSignal(
    toObservable(this.userId).pipe(
      filter((id): id is number => id != null),
      switchMap((id) => this.userService.getUser(id)),
    ),
  );

  // Signal<Task[]> — перезапросится при смене user
  readonly tasks = toSignal(
    toObservable(this.user).pipe(
      filter((user): user is User => user != null),
      switchMap((user) => this.userService.getUserTasks(user.tasksId)),
    ),
    { initialValue: [] as Task[] },
  );
}
