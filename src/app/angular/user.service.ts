import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { User, Task } from './models';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  // Имитируем задержку сети
  private readonly MOCK_DELAY_MS = 1000; // 3000ms обычно слишком долго для тестов

  public getUser(id: number): Observable<User> {
    const mockUser: User = {
      id,
      name: 'Дмитрий',
      tasksId: 2000,
      color: '#ffc0cb',
    };

    // of() + delay() автоматически очищают таймер при отписке (предотвращают утечки памяти)
    return of(mockUser).pipe(delay(this.MOCK_DELAY_MS));
  }

  public getUserTasks(tasksId: number): Observable<Task[]> {
    // Array.from лаконичнее и быстрее генерирует массивы
    const mockTasks: Task[] = Array.from({ length: 100 }, (_, i) => ({
      id: i + 1,
      title: `Task ${i + 1}`,
    }));

    return of(mockTasks).pipe(delay(this.MOCK_DELAY_MS));
  }
}
