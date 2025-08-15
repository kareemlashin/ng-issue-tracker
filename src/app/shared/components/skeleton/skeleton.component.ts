import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-skeleton',
  imports: [CommonModule],
  templateUrl: './skeleton.component.html',
  styleUrl: './skeleton.component.scss'
})
export class SkeletonComponent {
  @Input() width: string = '100%';
  @Input() height: string = '20px';
  @Input() type: 'text' | 'title' | 'button' | 'card' | 'avatar' | 'rectangle' | 'circle' = 'text';

  get skeletonClass(): string {
    return `skeleton-${this.type}`;
  }
}
