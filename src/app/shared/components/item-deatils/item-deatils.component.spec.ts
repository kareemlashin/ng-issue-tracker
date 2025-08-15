import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemDeatilsComponent } from './item-deatils.component';

describe('ItemDeatilsComponent', () => {
  let component: ItemDeatilsComponent;
  let fixture: ComponentFixture<ItemDeatilsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemDeatilsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItemDeatilsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
