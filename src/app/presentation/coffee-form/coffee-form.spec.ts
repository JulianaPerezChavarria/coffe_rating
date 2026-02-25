import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoffeeForm } from './coffee-form';

describe('CoffeeForm', () => {
  let component: CoffeeForm;
  let fixture: ComponentFixture<CoffeeForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoffeeForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoffeeForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
