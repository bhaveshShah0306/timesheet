import { Component, Input } from '@angular/core';
import { TimeSheetEvent } from '../../models/event.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-year-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './year-view.component.html',
  styleUrl: './year-view.component.css',
})
export class YearViewComponent {
  @Input() events: TimeSheetEvent[] = [];

  get groupedEvents() {
    const grouped = new Map<string, TimeSheetEvent[]>();

    this.events.forEach((event) => {
      const monthKey = event.startDateTime.toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      });

      if (!grouped.has(monthKey)) {
        grouped.set(monthKey, []);
      }
      grouped.get(monthKey)!.push(event);
    });

    return Array.from(grouped.entries()).map(([month, events]) => ({
      month,
      events,
    }));
  }
}
