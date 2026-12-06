import { Component, Input, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserService } from './user.service';
import { Task } from './models';
import { switchMap, catchError } from 'rxjs';
import { of } from 'rxjs';

@Component({
  selector: 'app-user',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1 [style.background]="userColor()">{{ userName() }}</h1>

    @if (isLoading()) {
      <p>Loading...</p>
    }

    @if (error(); as errorMsg) {
      <p style="color: red">{{ errorMsg }}</p>
    }

    @if (hasTasks()) {
      <ul>
        @for (task of tasks(); track task.id) {
          <li>{{ task.title }}</li>
        }
      </ul>
    }
  `,
})
export default class UserComponent {
  @Input() userId!: number;

  private readonly _userService = inject(UserService);

  readonly userName = signal('');
  readonly userColor = signal('');
  readonly isLoading = signal(true);
  readonly error = signal<string | null>(null);
  readonly tasks = signal<Task[]>([]);

  readonly hasTasks = computed(() => this.tasks().length > 0);

  constructor() {
    this._loadUser();
  }

  private _loadUser(): void {
    this.isLoading.set(true);
    this.error.set(null);

    this._userService.getUser(this.userId).pipe(
      switchMap((user) => {
        this.userName.set(user.name.toUpperCase());
        this.userColor.set(user.color);
        return this._userService.getUserTasks(user.tasksId);
      }),
      catchError(() => {
        this.error.set('An error occurred');
        this.isLoading.set(false);
        return of<Task[]>([]);
      }),
      takeUntilDestroyed()
    ).subscribe({
      next: (tasks: Task[]) => {
        this.tasks.set(tasks);
        this.isLoading.set(false);
      },
    });
  }
}
