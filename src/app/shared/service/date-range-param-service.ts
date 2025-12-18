import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FormatDate } from '../pipes/format-date';

@Injectable({
  providedIn: 'root'
})
export class DateRangeParamService {

constructor( private formatDate:FormatDate){}
getRangDateParam( page: number, size: number, startDate?: Date, endDate?: Date):HttpParams{
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sort', "id,desc"); 
    if (startDate && endDate) {
      params = params.set('startDate', this.formatDate.formatDateForApi(startDate));
      params = params.set('endDate', this.formatDate.formatDateForApi(endDate));
    }
return params;
} 



}
