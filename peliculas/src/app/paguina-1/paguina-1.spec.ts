import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Paguina1 } from './paguina-1';

describe('Paguina1', () => {
  let component: Paguina1;
  let fixture: ComponentFixture<Paguina1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Paguina1],
    }).compileComponents();

    fixture = TestBed.createComponent(Paguina1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
