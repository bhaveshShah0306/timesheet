import { TimeSheetEvent } from './event.model';

export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  events: TimeSheetEvent[];
}
