import {
  Component,
  Input,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, switchMap, takeUntil, tap, catchError, of } from 'rxjs';
import { UserService } from './user.service';
import { User, Task } from './models';

@Component({
  selector: 'user',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1 id="username" [style.background]="user?.color">
      {{ uppercaseName }}
    </h1>

    @if (loading) {
      <p>Loading...</p>
    } @else if (tasks.length) {
      <ul>
        @for (task of tasks; track task.id) {
          <li>{{ task.title }}</li>
        }
      </ul>
    }
  `,
})
export class UserComponent implements OnInit, OnDestroy {
  @Input({ required: true }) userId!: number;

  user: User | null = null;
  tasks: Task[] = [];
  loading = false;

  private readonly userService = inject(UserService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroy$ = new Subject<void>();

  get uppercaseName(): string {
    return this.user?.name?.toUpperCase() ?? '';
  }

  ngOnInit(): void {
    this.loadUserAndTasks();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadUserAndTasks(): void {
    this.loading = true;

    this.userService
      .getUser(this.userId)
      .pipe(
        tap((user) => (this.user = user)),
        switchMap((user) => this.userService.getUserTasks(user.tasksId)),
        catchError((err) => {
          console.error('Failed to load user data', err);
          return of([] as Task[]);
        }),
        takeUntil(this.destroy$),
      )
      .subscribe((tasks) => {
        this.tasks = tasks;
        this.loading = false;
        this.cdr.markForCheck();
      });
  }
}
