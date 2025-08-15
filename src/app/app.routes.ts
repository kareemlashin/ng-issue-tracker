import { Routes } from '@angular/router';

const DEFAULT_REDIRECT = '/issues/list';

export const routes: Routes = [
  { path: '', redirectTo: DEFAULT_REDIRECT, pathMatch: 'full' },

  {
    path: 'issues',
    loadComponent: () =>
      import('./shared/layout/issues-layout/issues-layout.component').then(
        (m) => m.IssuesLayoutComponent
      ),
    children: [
      { path: '', redirectTo: 'list', pathMatch: 'full' },

      {
        path: 'list',
        loadComponent: () =>
          import('./features/Issue/issue-list/issue-list.component').then(
            (m) => m.IssueListComponent
          ),
        data: { title: 'Issues List', breadcrumb: 'Issues' },
      },
      {
        path: 'create',
        loadComponent: () =>
          import('./features/Issue/issue-form/issue-form.component').then(
            (m) => m.IssueFormComponent
          ),
        data: { title: 'Create Issue', breadcrumb: 'Create', mode: 'create' },
      },
      {
        path: ':id',
        loadComponent: () =>
          import('./features/Issue/issue-detail/issue-detail.component').then(
            (m) => m.IssueDetailComponent
          ),
        data: { title: 'Issue Details', breadcrumb: 'Details' },
      },
      {
        path: 'edit/:id',
        loadComponent: () =>
          import('./features/Issue/issue-form/issue-form.component').then(
            (m) => m.IssueFormComponent
          ),
        data: { title: 'Edit Issue', breadcrumb: 'Edit', mode: 'edit' },
      },
    ],
  },

  { path: '**', redirectTo: DEFAULT_REDIRECT, pathMatch: 'full' },
];
