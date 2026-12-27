import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, Subject } from 'rxjs';
import UserComponent from './angular.component';
import type { Task, User } from './models';
import { UserService } from './user.service';

describe('UserComponent', () => {
  let fixture: ComponentFixture<UserComponent>;
  let service: jasmine.SpyObj<UserService>;

  const user: User = { name: 'Дмитрий', color: 'pink', tasksId: 2000 };
  const tasks: Task[] = [{ id: 1, title: 'Первая задача' }];

  const element = (): HTMLElement => fixture.nativeElement;

  beforeEach(() => {
    service = jasmine.createSpyObj<UserService>('UserService', ['getUser', 'getUserTasks']);
    service.getUser.and.returnValue(of(user));
    service.getUserTasks.and.returnValue(of(tasks));

    TestBed.configureTestingModule({
      imports: [UserComponent],
      providers: [provideZonelessChangeDetection()],
    });
    TestBed.overrideComponent(UserComponent, {
      set: { providers: [{ provide: UserService, useValue: service }] },
    });
    fixture = TestBed.createComponent(UserComponent);
  });

  it('does not request a user until an ID is provided', async () => {
    await fixture.whenStable();

    expect(service.getUser).not.toHaveBeenCalled();
    expect(element().querySelector('h1')).toBeNull();
    expect(element().textContent).toContain('Выберите пользователя.');
  });

  it('renders the user and tasks using the returned task ID', async () => {
    fixture.componentRef.setInput('userId', 10);
    await fixture.whenStable();

    expect(service.getUser).toHaveBeenCalledOnceWith(10);
    expect(service.getUserTasks).toHaveBeenCalledOnceWith(user.tasksId);
    expect(element().querySelector('h1')?.textContent).toBe('ДМИТРИЙ');
    expect(element().querySelector('h1')?.style.background).toBe('pink');
    expect(element().querySelector('li')?.textContent).toContain(tasks[0].title);
  });

  it('updates the zoneless view as user and task requests complete', async () => {
    const userResponse = new Subject<User>();
    const taskResponse = new Subject<Task[]>();
    service.getUser.and.returnValue(userResponse);
    service.getUserTasks.and.returnValue(taskResponse);
    fixture.componentRef.setInput('userId', 10);
    await fixture.whenStable();
    expect(element().querySelector('[role="status"]')).not.toBeNull();

    userResponse.next(user);
    await fixture.whenStable();
    expect(element().querySelector('h1')?.textContent).toBe('ДМИТРИЙ');
    expect(element().querySelector('[role="status"]')).not.toBeNull();

    taskResponse.next(tasks);
    await fixture.whenStable();
    expect(element().querySelector('li')).not.toBeNull();
    expect(element().querySelector('[role="status"]')).toBeNull();
  });

  it('unsubscribes from stale task requests when the user ID changes', async () => {
    const staleTasks = new Subject<Task[]>();
    service.getUserTasks.and.returnValues(staleTasks, of(tasks));
    fixture.componentRef.setInput('userId', 10);
    await fixture.whenStable();
    expect(staleTasks.observed).toBeTrue();

    fixture.componentRef.setInput('userId', 20);
    await fixture.whenStable();

    expect(staleTasks.observed).toBeFalse();
    expect(service.getUser).toHaveBeenCalledWith(20);
    staleTasks.next([{ id: 2, title: 'Устаревшая задача' }]);
    await fixture.whenStable();
    expect(element().textContent).not.toContain('Устаревшая задача');
  });

  it('unsubscribes from stale user requests and on destruction', async () => {
    const first = new Subject<User>();
    const second = new Subject<User>();
    service.getUser.and.returnValues(first, second);
    fixture.componentRef.setInput('userId', 10);
    await fixture.whenStable();

    fixture.componentRef.setInput('userId', 20);
    await fixture.whenStable();
    expect(first.observed).toBeFalse();
    expect(second.observed).toBeTrue();

    fixture.destroy();
    expect(second.observed).toBeFalse();
  });

  it('handles user errors and recovers on the next ID', async () => {
    const response = new Subject<User>();
    service.getUser.and.returnValues(response, of(user));
    fixture.componentRef.setInput('userId', 10);
    await fixture.whenStable();

    response.error(new Error('Request failed'));
    await fixture.whenStable();
    expect(element().querySelector('[role="alert"]')?.textContent).toContain(
      'Не удалось загрузить пользователя.',
    );

    fixture.componentRef.setInput('userId', 20);
    await fixture.whenStable();
    expect(element().querySelector('li')).not.toBeNull();
    expect(element().querySelector('[role="alert"]')).toBeNull();
  });

  it('retains the user when tasks fail', async () => {
    const response = new Subject<Task[]>();
    service.getUserTasks.and.returnValue(response);
    fixture.componentRef.setInput('userId', 10);
    await fixture.whenStable();

    response.error(new Error('Request failed'));
    await fixture.whenStable();
    expect(element().querySelector('h1')).not.toBeNull();
    expect(element().querySelector('[role="alert"]')?.textContent).toContain(
      'Не удалось загрузить задачи.',
    );
    expect(element().querySelector('[role="status"]')).toBeNull();
  });

  it('shows an empty state and resets when the ID is removed', async () => {
    service.getUserTasks.and.returnValue(of([]));
    fixture.componentRef.setInput('userId', 10);
    await fixture.whenStable();
    expect(element().textContent).toContain('Задач пока нет.');

    fixture.componentRef.setInput('userId', undefined);
    await fixture.whenStable();
    expect(element().querySelector('h1')).toBeNull();
    expect(element().textContent).toContain('Выберите пользователя.');
  });
});
