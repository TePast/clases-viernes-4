import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Paguina2 } from './paguina-2';

describe('Paguina2', () => {
  let component: Paguina2;
  let fixture: ComponentFixture<Paguina2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Paguina2],
    }).compileComponents();

    fixture = TestBed.createComponent(Paguina2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
