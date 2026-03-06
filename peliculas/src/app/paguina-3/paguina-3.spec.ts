import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Paguina3 } from './paguina-3';

describe('Paguina3', () => {
  let component: Paguina3;
  let fixture: ComponentFixture<Paguina3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Paguina3],
    }).compileComponents();

    fixture = TestBed.createComponent(Paguina3);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
