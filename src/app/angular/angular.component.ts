import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from './user.service';
import { User, Task } from './models';

@Component({
  selector: 'user',
  standalone: true,
  providers: [UserService],
  imports: [CommonModule],
  template: `
    <h1 id="username">
      {{ makeUppercase(user.name) }}
    </h1>
    <ul>
      <li *ngFor="let task of tasks">
        {{ task.title }}
      </li>
    </ul>
  `,
})
export class userBeforeComponent {
  @Input() userId!: number;
  public user!: User;
  public tasks!: Task[];
  userColor!: string;

  constructor(public userService: UserService) {
    setTimeout(() => {
      this.userService.getUser(this.userId).subscribe((user) => {
        this.user = user;

        document.getElementById('username')?.style.setProperty('background', user.color);

        this.userService.getUserTasks(user.tasksId).subscribe((tasks) => {
          this.tasks = tasks;
        });
      });
    }, 1000);
  }

  public makeUppercase(s: string) {
    return s?.toUpperCase();
  }
}
