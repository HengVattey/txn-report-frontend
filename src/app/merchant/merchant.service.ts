import { Injectable } from '@angular/core';
import { Imerchant } from './merchant.interface';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Merchant } from './merchant.model';
import { envrioment } from '../../environment/enviroment';

@Injectable({
  providedIn: 'root'
})
export class MerchantService implements Imerchant {
private baseUrl=envrioment.merchantUrl;

constructor(private http:HttpClient){}
 
  formatDateForApi(date: Date): string {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  verifyDate(page: number, size: number, startDate?: Date, endDate?: Date): HttpParams {
      let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
      //.set('sort', "id,desc"); 
    if (startDate && endDate) {
      params = params.set('startDate', this.formatDateForApi(startDate));
      params = params.set('endDate', this.formatDateForApi(endDate));
    }
  return params;
  }
  getMerchantTransaction(page: number, size: number, startDate?: Date, endDate?: Date): Observable<Merchant> {
    const params = this.verifyDate(page,size, startDate, endDate);
    return this.http.get<Merchant>(`${this.baseUrl}/merchant`, { params });
  }
}
