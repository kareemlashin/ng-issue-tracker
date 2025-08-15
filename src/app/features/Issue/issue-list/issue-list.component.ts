import { SkeletonComponent } from '../../../shared/components/skeleton/skeleton.component';
import { Router } from '@angular/router';
import { IssuesService } from '../../../core/services/issues.service';
import { CommonModule } from '@angular/common';
import { AlertComponent } from '../../../shared/components/alert/alert.component';
import { ItemDeatilsComponent } from '../../../shared/components/item-deatils/item-deatils.component';
import { ɵInternalFormsSharedModule } from '@angular/forms';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { NotFoundComponent } from '../../../shared/components/not-found/not-found.component';
@Component({
  imports: [
    SkeletonComponent,
    CommonModule,
    AlertComponent,
    ItemDeatilsComponent,
    ɵInternalFormsSharedModule,
    NotFoundComponent
  ],
  templateUrl: './issue-list.component.html',
  styleUrl: './issue-list.component.scss',
  standalone: true,
})
export class IssueListComponent implements OnInit, OnDestroy {
  loading: any = false;
  private subscription?: Subscription;
  issuesData: any = [];
  error: any;
  constructor(
    private issuesService: IssuesService,
    private router: Router,
  ) {}
  ngOnInit(): void {
    this.loading = true;
    this.gerIssues()

  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
  onAction(action: any) {
    console.log('action', action);
    if (action.type === 'eidt') {
      this.goToEdit(action.id);
    } else if (action.type === 'delete') {
      this.goToDelete(action.id);
    }
  }

  goToEdit(id: any) {

    this.router.navigate(['/issues/edit', id]);
  }
  goToDelete(id: any) {
    this.issuesService.delete(id).subscribe({
      next: (response) => {
        console.log('Issue deleted:', response);
        this.gerIssues();
      },
      error: (error) => {
        console.error('Error deleting issue:', error);
      },
    });
  }
  gerIssues(){
    const params = {
      _page: 1,
      _limit: 10,
      _sort: 'createdAt',
      _order: 'desc',
    };

    this.loading = true;
    this.error = null;

    this.subscription = this.issuesService.list(params).subscribe({
      next: (issues: any[]) => {
        // Transform each issue into array of { title, value }
        const items = issues.map((issue) => {
          const issueEntries: any = Object.keys(issue).map((key) => ({
            title: key,
            value: issue[key],
          }));
          issueEntries.push({
            title: 'actions',
            value: 'eidt',
            id: issueEntries[0].value,
          });
          issueEntries.push({
            title: 'actions',
            value: 'delete',
            id: issueEntries[0].value,
          });
          return issueEntries;
        });

        console.log('items', items);
        this.issuesData = items;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading issues:', error);
        this.error = error;
        this.loading = false;
      },
    });
  }
}
