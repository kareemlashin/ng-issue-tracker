import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

export type AlertType = 'success' | 'error' | 'warning' | 'info';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alert.component.html',
  styleUrl: './alert.component.scss'
})
export class AlertComponent implements OnInit, OnDestroy {
  @Input() type: AlertType = 'info';
  @Input() title: string = '';
  @Input() message: string = '';
  @Input() dismissible: boolean = true;
  @Input() autoClose: boolean = false;
  @Input() autoCloseDelay: number = 5000; // 5 seconds
  @Input() showIcon: boolean = true;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() variant: 'filled' | 'outlined' | 'minimal' = 'filled';
  @Input() position: 'top' | 'bottom' | 'static' = 'static';

  @Output() dismissed = new EventEmitter<void>();
  @Output() actionClick = new EventEmitter<void>();

  isVisible: boolean = true;
  private autoCloseTimer?: number;

  ngOnInit(): void {
    if (this.autoClose && this.autoCloseDelay > 0) {
      this.autoCloseTimer = window.setTimeout(() => {
        this.dismiss();
      }, this.autoCloseDelay);
    }
  }

  ngOnDestroy(): void {
    if (this.autoCloseTimer) {
      clearTimeout(this.autoCloseTimer);
    }
  }

  dismiss(): void {
    this.isVisible = false;
    this.dismissed.emit();
  }

  onActionClick(): void {
    this.actionClick.emit();
  }

  getIcon(): string {
    const icons = {
      success: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
      error: 'M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z',
      warning: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.082 16.5c-.77.833.192 2.5 1.732 2.5z',
      info: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
    };
    return icons[this.type];
  }

  getAlertClasses(): string {
    return [
      'alert',
      `alert-${this.type}`,
      `alert-${this.variant}`,
      `alert-${this.size}`,
      this.position !== 'static' ? `alert-${this.position}` : ''
    ].filter(Boolean).join(' ');
  }
}