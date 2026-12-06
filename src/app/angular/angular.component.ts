import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Input,
  OnChanges,
  OnDestroy,
  SimpleChanges,
} from '@angular/core';
import { ReplaySubject } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

import { UserService } from './user.service';
import { Task, User } from './models';

type UserViewModel = {
  user: User;
  tasks: Task[];
};

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule],
  // Если UserService должен быть синглтоном — убери providers и
  // зарегистрируй сервис через providedIn: 'root' или на уровне приложения.
  providers: [UserService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-container *ngIf="viewModel$ | async as vm">
      <h1 id="username" [style.background]="vm.user.color">
        {{ vm.user.name | uppercase }}
      </h1>

      <ul>
        <li *ngFor="let task of vm.tasks">
          {{ task.title }}
        </li>
      </ul>
    </ng-container>
  `,
})
export class UserComponent implements OnChanges, OnDestroy {
  @Input() userId!: number;

  private readonly userService = inject(UserService);
  private readonly userId$ = new ReplaySubject<number>(1);

  readonly viewModel$ = this.userId$.pipe(
    switchMap((userId) =>
      this.userService
        .getUser(userId)
        .pipe(
          switchMap((user) =>
            this.userService
              .getUserTasks(user.tasksId)
              .pipe(map((tasks): UserViewModel => ({ user, tasks }))),
          ),
        ),
    ),
  );

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['userId'] && this.userId != null) {
      this.userId$.next(this.userId);
    }
  }

  ngOnDestroy(): void {
    this.userId$.complete();
  }
}
