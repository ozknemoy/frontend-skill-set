import { Component, ChangeDetectionStrategy, input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { of, switchMap } from 'rxjs';
import { UserService } from './user.service';
import { Task } from './models';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (user(); as user) {
      <h1 [style.background]="user.color">
        {{ user.name | uppercase }}
      </h1>
    }

    <ul>
      @for (task of tasks(); track task.id) {
        <li>{{ task.title }}</li>
      }
    </ul>
  `,
})
export class UserComponent {
  private readonly userService = inject(UserService);

  readonly userId = input.required<number>();

  protected readonly user = toSignal(
    toObservable(this.userId).pipe(switchMap((id) => this.userService.getUser(id))),
  );

  protected readonly tasks = toSignal(
    toObservable(this.user).pipe(
      switchMap((user) => (user ? this.userService.getUserTasks(user.tasksId) : of<Task[]>([]))),
    ),
    { initialValue: [] },
  );
}
