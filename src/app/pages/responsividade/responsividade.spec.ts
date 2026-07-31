import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Responsividade } from './responsividade';

describe('Responsividade', () => {
  let component: Responsividade;
  let fixture: ComponentFixture<Responsividade>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Responsividade],
    }).compileComponents();

    fixture = TestBed.createComponent(Responsividade);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
