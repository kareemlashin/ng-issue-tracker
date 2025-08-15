import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-item-deatils',
  imports: [CommonModule, RouterLink],
  templateUrl: './item-deatils.component.html',
  styleUrl: './item-deatils.component.scss',
})
export class ItemDeatilsComponent {
  @Input() item: any;
  @Input() hideLabel: boolean = false;
  @Input() link='';
  @Output() action = new EventEmitter<any>();

  // check value if date or status r Priority
  getValue(value: any): string {
    if (value === null || value === undefined) {
      return '';
    }

    // Handle Date objects and date strings
    if (value instanceof Date) {
      return value.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    }

    // Check if string is a valid date
    if (typeof value === 'string' && this.isDateString(value)) {
      const date = new Date(value);
      if (!isNaN(date.getTime())) {
        return date.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        });
      }
    }

    if (typeof value === 'object') {
      return JSON.stringify(value, null, 2);
    }

    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No';
    }

    return String(value);
  }

  private isDateString(value: string): boolean {
    // Check for common date patterns
    const datePatterns = [
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/, // ISO format
      /^\d{4}-\d{2}-\d{2}/, // YYYY-MM-DD
      /^\d{2}\/\d{2}\/\d{4}/, // MM/DD/YYYY
    ];

    return datePatterns.some(pattern => pattern.test(value));
  }
  actionGo(type:any,id:any){
    this.action.emit({
      type: type,
      id: id
    });
  }
}
