import { Component, Input, ChangeDetectionStrategy, inject } from '@angular/core';
import { AsyncPipe, UpperCasePipe } from '@angular/common';
import { Subject, switchMap, map } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserService } from './user.service';
import { Task } from './models';

@Component({
  selector: 'user',
  standalone: true,
  providers: [UserService],
  imports: [AsyncPipe, UpperCasePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (vm$ | async; as vm) {
      <h1 id="username" [style.background]="vm.user.color">
        {{ vm.user.name | uppercase }}
      </h1>
      <ul>
        @for (task of vm.tasks; track task.id) {
          <li>{{ task.title }}</li>
        }
      </ul>
    }
  `,
})
export class UserComponent {
  private readonly userService = inject(UserService);
  private readonly userId$ = new Subject<number>();

  @Input({ required: true })
  set userId(value: number) {
    this.userId$.next(value);
  }

  readonly vm$ = this.userId$.pipe(
    switchMap((id) => this.userService.getUser(id)),
    switchMap((user) =>
      this.userService.getUserTasks(user.tasksId).pipe(map((tasks) => ({ user, tasks }))),
    ),
    takeUntilDestroyed(),
  );
}
