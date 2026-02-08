import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaperTrading } from './paper-trading';

describe('PaperTrading', () => {
  let component: PaperTrading;
  let fixture: ComponentFixture<PaperTrading>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaperTrading]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaperTrading);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
