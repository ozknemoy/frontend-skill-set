import { ChangeDetectionStrategy, Component, Input, OnChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from './user.service';
import { User, Task } from './models';

@Component({
  selector: 'user',
  standalone: true,
  imports: [CommonModule],
  providers: [UserService],
  template: `
    <h1 id="username" [style.background]="user?.color ?? null">
      {{ user?.name | uppercase }}
    </h1>

    <ul>
      <li *ngFor="let task of tasks">
        {{ task.title }}
      </li>
    </ul>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserComponent implements OnChanges {
  @Input({ required: true }) userId!: number;

  private readonly userService = inject(UserService);

  public user?: User;
  public tasks: Task[] = [];

  public ngOnChanges(): void {
    if (this.userId == null) {
      return;
    }

    this.userService.getUser(this.userId).subscribe({
      next: (user) => {
        this.user = user;

        this.userService.getUserTasks(user.tasksId).subscribe({
          next: (tasks) => {
            this.tasks = tasks;
          },
          error: (error: unknown) => {
            console.error('Не удалось загрузить задачи пользователя', error);
            this.tasks = [];
          },
        });
      },
      error: (error: unknown) => {
        console.error('Не удалось загрузить пользователя', error);
        this.user = undefined;
        this.tasks = [];
      },
    });
  }
}
