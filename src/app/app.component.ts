import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { YearComponent } from './components/year/year.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, YearComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'timesheet';
}
