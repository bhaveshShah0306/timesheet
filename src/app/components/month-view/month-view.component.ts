import { Component, Input } from '@angular/core';
import { TimeSheetEvent } from '../../models/event.model';
import { CalendarDay } from '../../models/calendarday.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-month-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './month-view.component.html',
  styleUrl: './month-view.component.css',
})
export class MonthViewComponent {
  @Input() events: TimeSheetEvent[] = [];
  @Input() selectedDate: Date = new Date();

  get calendarDays(): CalendarDay[] {
    const year = this.selectedDate.getFullYear();
    const month = this.selectedDate.getDate();

    // First day of the month
    const firstDay = new Date(year, month, 1);
    const firstDayOfWeek = firstDay.getDay();

    // Last day of the month
    const lastDay = new Date(year, month + 1, 0);
    const lastDate = lastDay.getDate();

    const days: CalendarDay[] = [];

    // Previous month days
    const prevMonthLastDay = new Date(year, month, 0);
    const prevMonthDays = prevMonthLastDay.getDate();

    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      const date = new Date(year, month - 1, prevMonthDays - i);
      days.push({
        date,
        isCurrentMonth: false,
        events: this.getEventsForDay(date),
      });
    }

    // Current month days
    for (let date = 1; date <= lastDate; date++) {
      const day = new Date(year, month, date);
      days.push({
        date: day,
        isCurrentMonth: true,
        events: this.getEventsForDay(day),
      });
    }

    // Next month days to fill the grid
    const remainingDays = 42 - days.length; // 6 rows * 7 days
    for (let date = 1; date <= remainingDays; date++) {
      const day = new Date(year, month + 1, date);
      days.push({
        date: day,
        isCurrentMonth: false,
        events: this.getEventsForDay(day),
      });
    }

    return days;
  }

  private getEventsForDay(date: Date): TimeSheetEvent[] {
    const dayStart = new Date(date);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(date);
    dayEnd.setHours(23, 59, 59, 999);

    return this.events
      .filter((event) => {
        const eventDate = event.startDateTime;
        return eventDate >= dayStart && eventDate <= dayEnd;
      })
      .sort((a, b) => a.startDateTime.getTime() - b.startDateTime.getTime());
  }

  isToday(date: Date): boolean {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  }
}
