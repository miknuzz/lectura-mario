import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mario } from './mario';

describe('Mario', () => {
  let component: Mario;
  let fixture: ComponentFixture<Mario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mario]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mario);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
