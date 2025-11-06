import { TimeSheetEvent } from './event.model';

export interface TimeSlot {
  hour: number;
  displayTime: string;
  events: TimeSheetEvent[];
}
