import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EventStoreService } from '../../services/EventStoreService';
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
export class YearComponent {}
