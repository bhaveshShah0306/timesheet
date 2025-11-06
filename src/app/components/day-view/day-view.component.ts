import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { TimeSheetEvent } from '../../models/event.model';
import { TimeSlot } from '../../models/timeslot.model';

@Component({
  selector: 'app-day-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './day-view.component.html',
  styleUrl: './day-view.component.css',
})
export class DayViewComponent {
  @Input() events: TimeSheetEvent[] = [];
  @Input() selectedDate: Date = new Date();

  get timeSlots(): TimeSlot[] {
    const slots: TimeSlot[] = [];

    for (let hour = 0; hour < 24; hour++) {
      const displayTime =
        hour === 0
          ? '12 AM'
          : hour < 12
          ? `${hour} AM`
          : hour === 12
          ? '12 PM'
          : `${hour - 12} PM`;

      const slotEvents = this.events.filter((event) => {
        const eventHour = event.startDateTime.getHours();
        return eventHour === hour;
      });

      slots.push({
        hour,
        displayTime,
        events: slotEvents,
      });
    }

    return slots;
  }

  calculateEventHeight(event: TimeSheetEvent): number {
    const duration =
      (event.endDateTime.getTime() - event.startDateTime.getTime()) /
      (1000 * 60); // minutes
    const baseHeight = 100; // Base height in pixels
    const additionalHeight = Math.floor(duration / 30) * 20; // 20px per 30 minutes
    return Math.max(baseHeight + additionalHeight, 100);
  }

  isCurrentHour(hour: number): boolean {
    const now = new Date();
    const today = new Date(this.selectedDate);

    return (
      now.getDate() === today.getDate() &&
      now.getMonth() === today.getMonth() &&
      now.getFullYear() === today.getFullYear() &&
      now.getHours() === hour
    );
  }
}
