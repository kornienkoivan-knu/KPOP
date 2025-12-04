import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserTableComponent } from './user-table.component';
import { UserService, User } from '../../services/user.service';
import { of } from 'rxjs';
import { By } from '@angular/platform-browser';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('UserTableComponent', () => {
  let component: UserTableComponent;
  let fixture: ComponentFixture<UserTableComponent>;
  let mockUserService: any;

  const mockUser: User = {
    name: { first: 'Alice', last: 'Smith' },
    gender: 'female',
    dob: { date: '1995-05-15T00:00:00.000Z', age: 25 },
    email: 'alice@test.com',
    phone: '555-0199',
    picture: { large: 'img_url' }
  };

  const mockUser2: User = { ...mockUser, name: { first: 'Bob', last: 'Jones' }, email: 'bob@test.com' };

  beforeEach(async () => {
    mockUserService = {
      getUsers: vi.fn().mockReturnValue(of([mockUser, mockUser2]))
    };

    await TestBed.configureTestingModule({
      imports: [UserTableComponent],
      providers: [
        { provide: UserService, useValue: mockUserService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UserTableComponent);
    component = fixture.componentInstance;
  });


  it('6. повинен створити компонент', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('7. повинен викликати getUsers при ініціалізації', () => {
    fixture.detectChanges();
    expect(mockUserService.getUsers).toHaveBeenCalled();
  });

  it('8. повинен завантажити користувачів у змінну users', () => {
    fixture.detectChanges();
    expect(component.users.length).toBe(2);
  });

  it('9. масив favorites має бути порожнім на початку', () => {
    fixture.detectChanges();
    expect(component.favorites).toEqual([]);
  });

  it('10. selectedUser має бути null на початку', () => {
    fixture.detectChanges();
    expect(component.selectedUser).toBeNull();
  });

  it('11. повинен відобразити заголовок "Users"', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h2')?.textContent).toContain('Users');
  });

  it('12. повинен відобразити правильну кількість рядків у таблиці', () => {
    fixture.detectChanges();
    const rows = fixture.debugElement.queryAll(By.css('tbody tr'));
    expect(rows.length).toBe(2);
  });

  it('13. повинен відобразити ім\'я користувача в першому рядку', () => {
    fixture.detectChanges();
    const firstRowName = fixture.nativeElement.querySelector('tbody tr td:first-child');
    expect(firstRowName.textContent).toContain('Alice');
  });

  it('14. повинен відобразити дату народження', () => {
    fixture.detectChanges();
    const dateCell = fixture.nativeElement.querySelector('tbody tr td:nth-child(4)');
    expect(dateCell.textContent.trim().length).toBeGreaterThan(0);
  });

  it('15. повинен додати користувача в favorites при виклику addFavorite', () => {
    fixture.detectChanges();
    component.addFavorite(mockUser);
    expect(component.favorites).toContain(mockUser);
  });

  it('16. НЕ повинен додавати дублікати в favorites', () => {
    fixture.detectChanges();
    component.addFavorite(mockUser);
    component.addFavorite(mockUser);
    expect(component.favorites.length).toBe(1);
  });

  it('17. повинен додавати різних користувачів', () => {
    fixture.detectChanges();
    component.addFavorite(mockUser);
    component.addFavorite(mockUser2);
    expect(component.favorites.length).toBe(2);
  });

  

  it('18. клік по кнопці "Add" повинен викликати addFavorite', () => {
    fixture.detectChanges();
    vi.spyOn(component, 'addFavorite');
    const button = fixture.debugElement.query(By.css('button'));
    button.nativeElement.click();
    expect(component.addFavorite).toHaveBeenCalledWith(mockUser);
  });

  it('19. перевірка виклику методу openPopup', () => {
    fixture.detectChanges();
    vi.spyOn(component, 'openPopup');
    const row = fixture.debugElement.query(By.css('tbody tr'));
    row.nativeElement.click();
    expect(component.openPopup).toHaveBeenCalled();
  });

  it('20. повинен встановити selectedUser при виклику openPopup', () => {
    fixture.detectChanges();
    component.openPopup(mockUser);
    expect(component.selectedUser).toEqual(mockUser);
  });

  it('21. клік по рядку таблиці повинен викликати openPopup', () => {
    fixture.detectChanges();
    vi.spyOn(component, 'openPopup');
    const row = fixture.debugElement.query(By.css('tbody tr'));
    row.nativeElement.click();
    expect(component.openPopup).toHaveBeenCalledWith(mockUser);
  });


  it('22. метод closePopup повинен очистити selectedUser', () => {
    fixture.detectChanges();
    component.selectedUser = mockUser;
    component.closePopup();
    expect(component.selectedUser).toBeNull();
  });


  it('23. таблиця має бути порожньою, якщо сервіс повернув []', () => {
    mockUserService.getUsers.mockReturnValue(of([]));
    fixture.detectChanges();
    const rows = fixture.debugElement.queryAll(By.css('tbody tr'));
    expect(rows.length).toBe(0);
  });
});