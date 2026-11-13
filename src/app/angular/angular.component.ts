import { Component, Input, OnInit, OnDestroy, ChangeDetectionStrategy, inject } from '@angular/core';
import { AsyncPipe, UpperCasePipe } from '@angular/common';
import { Observable, Subject, switchMap, takeUntil } from 'rxjs';
import { UserService } from './user.service';
import { User, Task } from './models';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [AsyncPipe, UpperCasePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    h1 { background: v-bind('user?.color') }
  `],
  template: `
    @if (user) {
      <h1>{{ user.name | uppercase }}</h1>
    }
    <ul>
      @for (task of tasks$ | async; track task.id) {
        <li>{{ task.title }}</li>
      }
    </ul>
  `,
})
export class UserComponent implements OnInit, OnDestroy {
  @Input({ required: true }) userId!: number;

  private readonly userService = inject(UserService);
  private readonly destroy$ = new Subject<void>();

  user: User | null = null;
  tasks$!: Observable<Task[]>;

  ngOnInit(): void {
    this.userService.getUser(this.userId)
      .pipe(takeUntil(this.destroy$))
      .subscribe((user) => {
        this.user = user;
        this.tasks$ = this.userService.getUserTasks(user.tasksId);
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

