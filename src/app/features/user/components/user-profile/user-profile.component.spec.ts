import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserProfileComponent } from './user-profile.component';

describe('UserProfileComponent', () => {
  let component: UserProfileComponent;
  let fixture: ComponentFixture<UserProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserProfileComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UserProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should increase and decrease age', () => {
    component.increaseAge();
    expect(component.age).toBe(25);

    component.decreaseAge();
    expect(component.age).toBe(24);
  });

  it('should reset age to the initial value', () => {
    component.age = 40;
    component.resetAge();
    expect(component.age).toBe(component.initialAge);
  });

  it('should not decrease age below zero', () => {
    component.age = 0;
    component.decreaseAge();
    expect(component.age).toBe(0);
  });
});
