import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComunicacaoComponentes } from './comunicacao-componentes';

describe('ComunicacaoComponentes', () => {
  let component: ComunicacaoComponentes;
  let fixture: ComponentFixture<ComunicacaoComponentes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComunicacaoComponentes],
    }).compileComponents();

    fixture = TestBed.createComponent(ComunicacaoComponentes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
