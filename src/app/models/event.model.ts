export interface TimeSheetEvent {
  id: string;
  title: string;
  customer: string;
  project: string;
  warehouse: string;
  user: string;
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';

  // Timing
  startDateTime: Date;
  endDateTime: Date;

  // Optional fields
  olaTarget?: number;
  slaTarget?: number;
  vehicle?: string;
  colour?: string;

  // Metadata
  createdAt: Date;
  updatedAt: Date;
}
