import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { LoginForm } from './login-form';

describe('LoginForm', () => {
  let component: LoginForm;
  let fixture: ComponentFixture<LoginForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginForm],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit login event when form is valid and submitted', () => {
    spyOn(component.login, 'emit');
    component.form.setValue({ email: 'test@email.com', password: '123456' });
    component.submit();
    expect(component.login.emit).toHaveBeenCalledWith({
      email: 'test@email.com',
      password: '123456',
    });
  });

  it('should not emit login event when form is invalid', () => {
    spyOn(component.login, 'emit');
    component.form.setValue({ email: '', password: '' });
    component.submit();
    expect(component.login.emit).not.toHaveBeenCalled();
  });
});
