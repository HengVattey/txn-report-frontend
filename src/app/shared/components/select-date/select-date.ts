import { FormsModule } from '@angular/forms';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePickerModule } from 'primeng/datepicker';
import { max } from 'rxjs';

@Component({
  selector: 'app-select-date',
  imports: [FormsModule,DatePickerModule],
  templateUrl:'./select-date.html',
  styleUrl: './select-date.css'
})
export class SelectDate {

  @Input() startDate?: Date ;
  @Input() endDate?: Date ;
  @Input() minEndDate?: Date ;
  @Input() maxEndDate?: Date ;
  @Output() startDateChange = new EventEmitter<Date>();
  @Output() endDateChange = new EventEmitter<Date>();

  onStartDateSelect(date: Date) {
    this.startDate=date;
    if(this.startDate){
      this.minEndDate=this.startDate;
      const maxDate=new Date(this.startDate);
      maxDate.setDate(maxDate.getDate()+6);
      this.maxEndDate=maxDate;
    }
    this.startDateChange.emit(date);
    console.log(date);
  }

  onEndDateSelect(date: Date) {
    this.endDateChange.emit(date);
    console.log(date);

  }


}
