import { TestBed } from '@angular/core/testing';
import { UserService } from './user.service';

describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserService);
  });

  it('should return all users', () => {
    expect(service.getUsers()).toHaveLength(3);
  });

  it('should find a user by id', () => {
    expect(service.getUserById(2)?.name).toBe('Binh');
  });

  it('should add and delete users', () => {
    service.addUser({ id: 4, name: 'Dung', email: 'dung@gmail.com' });
    expect(service.getUserById(4)?.name).toBe('Dung');

    service.deleteUser(4);
    expect(service.getUserById(4)).toBeUndefined();
  });
});
