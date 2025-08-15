import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IssuesLayoutComponent } from './issues-layout.component';

describe('IssuesLayoutComponent', () => {
  let component: IssuesLayoutComponent;
  let fixture: ComponentFixture<IssuesLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IssuesLayoutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IssuesLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
