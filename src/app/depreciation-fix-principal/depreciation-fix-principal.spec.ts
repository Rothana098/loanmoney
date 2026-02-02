import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepreciationFixPrincipal } from './depreciation-fix-principal';

describe('DepreciationFixPrincipal', () => {
  let component: DepreciationFixPrincipal;
  let fixture: ComponentFixture<DepreciationFixPrincipal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepreciationFixPrincipal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DepreciationFixPrincipal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
