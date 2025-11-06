import { Component, Input } from '@angular/core';
import { TimeSheetEvent } from '../../models/event.model';
import { WeekDay } from '../../models/weekday.model';
import { TimeSlot } from '../../models/timeslot.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-week-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './week-view.component.html',
  styleUrl: './week-view.component.css',
})
export class WeekViewComponent {
  @Input() events: TimeSheetEvent[] = [];
  @Input() selectedDate: Date = new Date();

  timeSlots: TimeSlot[] = Array.from({ length: 24 }, (_, i) => ({
    hour: i,
    displayTime:
      i === 0
        ? '12 AM'
        : i < 12
        ? `${i} AM`
        : i === 12
        ? '12 PM'
        : `${i - 12} PM`,
    events: [],
  }));

  get weekStart(): Date {
    const date = new Date(this.selectedDate);
    const day = date.getDay();
    const diff = date.getDate() - day;
    const start = new Date(date.setDate(diff));
    start.setHours(0, 0, 0, 0);
    return start;
  }

  get weekDays(): WeekDay[] {
    const days: WeekDay[] = [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    for (let i = 0; i < 7; i++) {
      const date = new Date(this.weekStart);
      date.setDate(date.getDate() + i);

      days.push({
        date,
        dayName: dayNames[i],
        events: this.getEventsForDay(date),
      });
    }

    return days;
  }

  private getEventsForDay(date: Date): TimeSheetEvent[] {
    const dayStart = new Date(date);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(date);
    dayEnd.setHours(23, 59, 59, 999);

    return this.events.filter((event) => {
      const eventDate = event.startDateTime;
      return eventDate >= dayStart && eventDate <= dayEnd;
    });
  }

  getEventsForSlot(
    dayEvents: TimeSheetEvent[],
    hour: number
  ): TimeSheetEvent[] {
    return dayEvents.filter((event) => {
      const eventHour = event.startDateTime.getHours();
      return eventHour === hour;
    });
  }

  calculateEventHeight(event: TimeSheetEvent): number {
    const duration =
      (event.endDateTime.getTime() - event.startDateTime.getTime()) /
      (1000 * 60); // minutes
    const hourHeight = 60; // pixels per hour
    const height = (duration / 60) * hourHeight;
    return Math.max(height, 20); // Minimum height of 20px
  }

  isToday(date: Date): boolean {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  }

  isCurrentHour(date: Date, hour: number): boolean {
    if (!this.isToday(date)) return false;
    const now = new Date();
    return now.getHours() === hour;
  }
}
