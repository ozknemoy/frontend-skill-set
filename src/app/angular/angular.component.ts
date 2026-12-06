import {
  Component,
  ChangeDetectionStrategy,
  inject,
  input,
} from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap, filter } from 'rxjs';

import { UserService } from './user.service';
import { User, Task } from './models';

@Component({
  selector: 'user',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (user(); as u) {
      <h1 [style.background]="u.color">
        {{ u.name | uppercase }}
      </h1>
    }
    @if (tasks(); as taskList) {
      <ul>
        @for (task of taskList; track task.id) {
          <li>{{ task.title }}</li>
        }
      </ul>
    }
  `,
})
export class UserComponent {
  private readonly userService = inject(UserService);

  readonly userId = input.required<number>();

  readonly user = toSignal(
    toObservable(this.userId).pipe(
      filter(Boolean),
      switchMap((id) => this.userService.getUser(id))
    )
  );

  readonly tasks = toSignal(
    toObservable(this.user).pipe(
      filter((u): u is User => !!u),
      switchMap((u) => this.userService.getUserTasks(u.tasksId))
    )
  );
}
