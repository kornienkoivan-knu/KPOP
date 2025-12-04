import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { UserService, User } from './user.service';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';

describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;
  const mockApiUrl = 'https://randomuser.me/api/?results=10';

  const mockUsersResponse = {
    results: [
      {
        name: { first: 'John', last: 'Doe' },
        gender: 'male',
        dob: { date: '1990-01-01', age: 30 },
        email: 'john@test.com',
        phone: '123456',
        picture: { large: 'url' }
      }
    ]
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UserService]
    });
    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('1. повинен створити сервіс', () => {
    expect(service).toBeTruthy();
  });

  it('2. повинен виконати GET запит до правильного URL', () => {
    service.getUsers().subscribe();
    const req = httpMock.expectOne(mockApiUrl);
    expect(req.request.method).toBe('GET');
    req.flush({ results: [] });
  });

  it('3. повинен повернути масив користувачів', () => {
    service.getUsers().subscribe(users => {
      expect(users.length).toBe(1);
      expect(users).toEqual(mockUsersResponse.results as unknown as User[]);
    });

    const req = httpMock.expectOne(mockApiUrl);
    req.flush(mockUsersResponse);
  });

  it('4. повинен обробити порожню відповідь', () => {
    service.getUsers().subscribe(users => {
      expect(users.length).toBe(0);
    });

    const req = httpMock.expectOne(mockApiUrl);
    req.flush({ results: [] });
  });

  it('5. ім\'я першого користувача має бути правильного типу', () => {
    service.getUsers().subscribe(users => {
      expect(users[0].name.first).toEqual(expect.any(String));
    });

    const req = httpMock.expectOne(mockApiUrl);
    req.flush(mockUsersResponse);
  });
});