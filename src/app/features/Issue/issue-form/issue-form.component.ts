import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
  FormBuilder,
} from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil, finalize } from 'rxjs';

import { IssuesService } from '../../../core/services/issues.service';
import { priorities, statuses, Issue } from '../../../core/models/issue.model';
import { DynamicInputComponent } from '../../../shared/components/dynamic-input/dynamic-input.component';
import { LoadingComponent } from '../../../shared/components/loading/loading.component';
import { AlertComponent } from '../../../shared/components/alert/alert.component';

interface FormField {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'select';
  options?: string[];
  validators?: any[];
}

@Component({
  selector: 'app-issue-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    DynamicInputComponent,
    LoadingComponent,
    AlertComponent,
  ],
  templateUrl: './issue-form.component.html',
  styleUrls: ['./issue-form.component.scss'],
})
export class IssueFormComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  form!: FormGroup;
  isSubmitted = false;
  isEdit = false;
  issueId: string | null = null;
  loading = false;
  error = '';

  readonly fields: FormField[] = [
    {
      name: 'title',
      label: 'Title',
      type: 'text',
      validators: [Validators.required, Validators.minLength(3)],
    },
    {
      name: 'description',
      label: 'Description',
      type: 'textarea',
      validators: [Validators.required],
    },
    {
      name: 'assignee',
      label: 'Assignee',
      type: 'text',
      validators: [Validators.required],
    },
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      options: statuses,
      validators: [Validators.required],
    },
    {
      name: 'priority',
      label: 'Priority',
      type: 'select',
      options: priorities,
      validators: [Validators.required],
    },
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private issuesService: IssuesService,
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.subscribeToRouteParams();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initializeForm(): void {
    const formControls: { [key: string]: FormControl } = {};

    this.fields.forEach(field => {
      formControls[field.name] = new FormControl('', field.validators || []);
    });

    this.form = this.fb.group(formControls);
  }

  private subscribeToRouteParams(): void {
    this.route.params
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        const id = params['id'];
        if (id) {
          this.isEdit = true;
          this.issueId = id;
          this.loadIssue(id);
        }
      });
  }

  private loadIssue(id: string): void {
    this.loading = true;
    this.error = '';

    this.issuesService.get(id)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.loading = false)
      )
      .subscribe({
        next: (issue: Issue) => {
          this.populateForm(issue);
        },
        error: (error) => {
          this.error = this.getErrorMessage(error);
        }
      });
  }

  private populateForm(issue: Issue): void {
    this.form.patchValue({
      title: issue.title || '',
      description: issue.description || '',
      status: issue.status || '',
      priority: issue.priority || '',
      assignee: issue.assignee || '',
    });
  }

  private getErrorMessage(error: any): string {
    if (error?.error?.message) {
      return error.error.message;
    }
    if (error?.message) {
      return error.message;
    }
    return 'An unexpected error occurred';
  }

  onSubmit(): void {
    this.isSubmitted = true;
    this.form.markAllAsTouched();
    this.error = '';

    if (!this.form.valid) {
      return;
    }

    const formValue = this.prepareFormValue();
    this.loading = true;

    const operation$ = this.isEdit && this.issueId
      ? this.issuesService.update(this.issueId, formValue)
      : this.issuesService.create(formValue);

    operation$
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.loading = false)
      )
      .subscribe({
        next: () => {
          this.navigateToIssuesList();
        },
        error: (error) => {
          window.scrollTo(0, 0);
          this.error = this.getErrorMessage(error);
        }
      });
  }

  private prepareFormValue(): Partial<Issue> {
    const now = new Date().toISOString();
    const formValue = { ...this.form.value };

    if (this.isEdit) {
      formValue.updatedAt = now;
    } else {
      formValue.createdAt = now;
      formValue.updatedAt = now;
    }

    return formValue;
  }

  onCancel(): void {
    this.navigateToIssuesList();
  }

  private navigateToIssuesList(): void {
    this.router.navigate(['/issues']);
  }

  // Helper methods for template
  get isFormInvalid(): boolean {
    return this.form.invalid && this.isSubmitted;
  }

  get submitButtonText(): string {
    return this.isEdit ? 'Update Issue' : 'Create Issue';
  }

  get pageTitle(): string {
    return this.isEdit ? 'Edit Issue' : 'Create New Issue';
  }

  clearError(): void {
    this.error = '';
  }
}