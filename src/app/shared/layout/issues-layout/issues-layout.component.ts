import { Component } from '@angular/core';
import { FooterComponent } from "../../components/footer/footer.component";
import { NavComponent } from '../../components/nav/nav.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-issues-layout',
  imports: [RouterOutlet, FooterComponent,NavComponent],
  templateUrl: './issues-layout.component.html',
  styleUrl: './issues-layout.component.scss'
})
export class IssuesLayoutComponent {

}
