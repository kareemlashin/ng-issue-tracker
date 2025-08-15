import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IssuesService } from '../../../core/services/issues.service';
import { Subscription } from 'rxjs';
import { AlertComponent } from '../../../shared/components/alert/alert.component';
import { SkeletonComponent } from '../../../shared/components/skeleton/skeleton.component';
import { ItemDeatilsComponent } from '../../../shared/components/item-deatils/item-deatils.component';

@Component({
  selector: 'app-issue-detail',
  standalone: true,
  imports: [CommonModule,AlertComponent,CommonModule,SkeletonComponent,ItemDeatilsComponent],
  templateUrl: './issue-detail.component.html',
  styleUrls: ['./issue-detail.component.scss'],
})
export class IssueDetailComponent implements OnInit, OnDestroy {
  constructor(
    private route: ActivatedRoute,
    private issuesService: IssuesService,
  ) {
  }

    loading: any = false;
    private subscription?: Subscription;
    issuesData: any = [];
    error: any;

    ngOnInit(): void {
      this.loading = true;
      this.route.params.subscribe((params) => {

        console.log('params', params);
        if (params['id']) {
          this.getIssue(params['id']);
        }
      })

    }
    getIssue(id:any){
      this.subscription = this.issuesService.get(id).subscribe({
        next: (issue: any) => {
          // Transform the issue into an array of { title, value }
          const items = Object.keys(issue).map((key) => ({ title: key, value: issue[key] }));
          items.push({
            title: 'actions',
            value: 'eidt'
          });
          items.push({
            title: 'actions',
            value: 'delete'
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
    ngOnDestroy(): void {
      if (this.subscription) {
        this.subscription.unsubscribe();
      }
    }
}
