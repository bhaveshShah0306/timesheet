// src/app/services/event-store.service.ts
import { Injectable, signal, computed } from '@angular/core';
import { TimeSheetEvent } from '../models/event.model';

@Injectable({
  providedIn: 'root',
})
export class EventStoreService {
  // Core state signals
  private events = signal<TimeSheetEvent[]>([]);
  private selectedView = signal<'year' | 'month' | 'week' | 'day'>('year');
  private selectedDate = signal<Date>(new Date());
  private loading = signal<boolean>(false);

  // Public read-only signals
  readonly allEvents = this.events.asReadonly();
  readonly currentView = this.selectedView.asReadonly();
  readonly currentDate = this.selectedDate.asReadonly();
  readonly isLoading = this.loading.asReadonly();

  // Computed signals for filtered events
  readonly yearEvents = computed(() => {
    const year = this.selectedDate().getFullYear();
    return this.events()
      .filter((event) => event.startDateTime.getFullYear() === year)
      .sort((a, b) => a.startDateTime.getTime() - b.startDateTime.getTime());
  });

  readonly monthEvents = computed(() => {
    const date = this.selectedDate();
    const year = date.getFullYear();
    const month = date.getMonth();

    return this.events()
      .filter((event) => {
        const eventDate = event.startDateTime;
        return (
          eventDate.getFullYear() === year && eventDate.getMonth() === month
        );
      })
      .sort((a, b) => a.startDateTime.getTime() - b.startDateTime.getTime());
  });

  readonly weekEvents = computed(() => {
    const date = this.selectedDate();
    const weekStart = this.getWeekStart(date);
    const weekEnd = this.getWeekEnd(date);

    return this.events()
      .filter((event) => {
        const eventDate = event.startDateTime;
        return eventDate >= weekStart && eventDate <= weekEnd;
      })
      .sort((a, b) => a.startDateTime.getTime() - b.startDateTime.getTime());
  });

  readonly dayEvents = computed(() => {
    const date = this.selectedDate();
    const dayStart = new Date(date);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(date);
    dayEnd.setHours(23, 59, 59, 999);

    return this.events()
      .filter((event) => {
        const eventDate = event.startDateTime;
        return eventDate >= dayStart && eventDate <= dayEnd;
      })
      .sort((a, b) => a.startDateTime.getTime() - b.startDateTime.getTime());
  });

  // Actions
  addEvent(event: TimeSheetEvent): void {
    this.events.update((events) => [...events, event]);
    this.saveToLocalStorage();
  }

  updateEvent(id: string, updates: Partial<TimeSheetEvent>): void {
    this.events.update((events) =>
      events.map((event) =>
        event.id === id
          ? { ...event, ...updates, updatedAt: new Date() }
          : event
      )
    );
    this.saveToLocalStorage();
  }

  deleteEvent(id: string): void {
    this.events.update((events) => events.filter((event) => event.id !== id));
    this.saveToLocalStorage();
  }

  setView(view: 'year' | 'month' | 'week' | 'day'): void {
    this.selectedView.set(view);
  }

  setDate(date: Date): void {
    this.selectedDate.set(date);
  }

  // Persistence
  private saveToLocalStorage(): void {
    localStorage.setItem('timesheet-events', JSON.stringify(this.events()));
  }

  loadFromLocalStorage(): void {
    const stored = localStorage.getItem('timesheet-events');
    if (stored) {
      const events = JSON.parse(stored) as TimeSheetEvent[];
      // Deserialize dates
      const deserializedEvents = events.map((e) => ({
        ...e,
        startDateTime: new Date(e.startDateTime),
        endDateTime: new Date(e.endDateTime),
        createdAt: new Date(e.createdAt),
        updatedAt: new Date(e.updatedAt),
      }));
      this.events.set(deserializedEvents);
    }
  }

  // Utility methods
  private getWeekStart(date: Date): Date {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust for Sunday
    const weekStart = new Date(d.setDate(diff));
    weekStart.setHours(0, 0, 0, 0);
    return weekStart;
  }

  private getWeekEnd(date: Date): Date {
    const weekStart = this.getWeekStart(date);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);
    weekEnd.setHours(23, 59, 59, 999);
    return weekEnd;
  }
}
