import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepreciationFix } from './depreciation-fix';

describe('DepreciationFix', () => {
  let component: DepreciationFix;
  let fixture: ComponentFixture<DepreciationFix>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepreciationFix]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DepreciationFix);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
