import { TimeSheetEvent } from './event.model';

export interface WeekDay {
  date: Date;
  dayName: string;
  events: TimeSheetEvent[];
}
