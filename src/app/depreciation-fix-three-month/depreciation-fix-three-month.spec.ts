import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepreciationFixThreeMonth } from './depreciation-fix-three-month';

describe('DepreciationFixThreeMonth', () => {
  let component: DepreciationFixThreeMonth;
  let fixture: ComponentFixture<DepreciationFixThreeMonth>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepreciationFixThreeMonth]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DepreciationFixThreeMonth);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
