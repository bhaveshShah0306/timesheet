import { Component, inject, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EventStoreService } from '../../services/event-store-service';
import { EventFormDialogComponent } from '../event-form-dialog/event-form-dialog.component';
import { YearViewComponent } from '../year-view/year-view.component';
import { MonthViewComponent } from '../month-view/month-view.component';
import { WeekViewComponent } from '../week-view/week-view.component';
import { DayViewComponent } from '../day-view/day-view.component';

@Component({
  selector: 'app-year',
  standalone: true,
  imports: [
    CommonModule,
    MatTabsModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    YearViewComponent,
    MonthViewComponent,
    WeekViewComponent,
    DayViewComponent,
  ],
  templateUrl: './year.component.html',
  styleUrl: './year.component.css',
})
export class YearComponent implements OnInit {
  private eventStore = inject(EventStoreService);
  private dialog = inject(MatDialog);

  // Expose signals for template
  readonly currentView = this.eventStore.currentView;
  readonly currentDate = this.eventStore.currentDate;
  readonly yearEvents = this.eventStore.yearEvents;
  readonly monthEvents = this.eventStore.monthEvents;
  readonly weekEvents = this.eventStore.weekEvents;
  readonly dayEvents = this.eventStore.dayEvents;

  // Computed for tab index
  readonly selectedTabIndex = computed(() => {
    const views = ['year', 'month', 'week', 'day'];
    return views.indexOf(this.currentView());
  });

  ngOnInit(): void {
    this.eventStore.loadFromLocalStorage();
  }

  onTabChange(index: number): void {
    const views: ('year' | 'month' | 'week' | 'day')[] = [
      'year',
      'month',
      'week',
      'day',
    ];
    this.eventStore.setView(views[index]);
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(EventFormDialogComponent, {
      width: '600px',
      data: { currentView: this.currentView() },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.eventStore.addEvent(result);
      }
    });
  }
}
