import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Emplyee } from './emplyee';

describe('Emplyee', () => {
  let component: Emplyee;
  let fixture: ComponentFixture<Emplyee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Emplyee],
    }).compileComponents();

    fixture = TestBed.createComponent(Emplyee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
