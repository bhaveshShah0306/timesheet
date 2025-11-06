import { Component, Inject } from '@angular/core';
import { TimeSheetEvent } from '../../models/event.model';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-event-form-dialog',
  standalone: true,
  imports: [],
  templateUrl: './event-form-dialog.component.html',
  styleUrl: './event-form-dialog.component.css',
})
export class EventFormDialogComponent {
  eventForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<EventFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { currentView: string }
  ) {
    const now = new Date();
    const endTime = new Date(now.getTime() + 2 * 60 * 60 * 1000); // 2 hours later

    this.eventForm = this.fb.group({
      customer: ['', Validators.required],
      project: ['', Validators.required],
      warehouse: ['', Validators.required],
      user: ['', Validators.required],
      status: ['scheduled', Validators.required],
      startDate: [now, Validators.required],
      startTime: [this.formatTime(now), Validators.required],
      endDate: [endTime, Validators.required],
      endTime: [this.formatTime(endTime), Validators.required],
      olaTarget: [null],
      slaTarget: [null],
      vehicle: [''],
      colour: ['#4CAF50'],
    });
  }

  private formatTime(date: Date): string {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  }

  onSubmit(): void {
    if (this.eventForm.valid) {
      const formValue = this.eventForm.value;

      // Combine date and time
      const startDateTime = this.combineDateAndTime(
        formValue.startDate,
        formValue.startTime
      );
      const endDateTime = this.combineDateAndTime(
        formValue.endDate || formValue.startDate,
        formValue.endTime || formValue.startTime
      );

      const event: TimeSheetEvent = {
        id: this.generateId(),
        title: `${formValue.warehouse} - ${formValue.user}`,
        customer: formValue.customer,
        project: formValue.project,
        warehouse: formValue.warehouse,
        user: formValue.user,
        status: formValue.status,
        startDateTime,
        endDateTime,
        olaTarget: formValue.olaTarget,
        slaTarget: formValue.slaTarget,
        vehicle: formValue.vehicle || undefined,
        colour: formValue.colour,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      this.dialogRef.close(event);
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.eventForm.controls).forEach((key) => {
        this.eventForm.get(key)?.markAsTouched();
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  private combineDateAndTime(date: Date, time: string): Date {
    const [hours, minutes] = time.split(':').map(Number);
    const combined = new Date(date);
    combined.setHours(hours, minutes, 0, 0);
    return combined;
  }

  private generateId(): string {
    return `event-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
