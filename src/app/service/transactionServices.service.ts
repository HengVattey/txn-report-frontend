import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Page, TransactionStatus } from '../model/pageResponse.model';
import { envrioment } from '../../environment/enviroment';
import { FormatDate } from '../shared/pipes/format-date';
import { DateRangeParamService } from '../shared/service/date-range-param-service';

@Injectable({
  providedIn: 'root'
})
export class TrasactionServices{

private baseUrl = envrioment.transactionUrl;

  private transactionsSource = new BehaviorSubject<Page<any> | null>(null);
  private countStatusSource = new BehaviorSubject<TransactionStatus | null>(null);
  public countStatus = this.countStatusSource.asObservable();
  public transactions = this.transactionsSource.asObservable();
  constructor(private http: HttpClient, 
              private formatDate:FormatDate,
              private dateRangeParamService:DateRangeParamService
             ) { }

  getTableTransactionSuc(page: number, size: number, startDate?: Date, endDate?: Date):  Observable<Page<any>> {

   const params = this.dateRangeParamService.getRangDateParam(page,size, startDate, endDate);
    return this.http.get<Page<any>>(`${this.baseUrl}/tableTransactionSuc`, { params });
  }

  getTableTransactionErr(page: number, size: number, startDate?: Date, endDate?: Date): Observable<Page<any>> {
   const params = this.dateRangeParamService.getRangDateParam(page,size, startDate, endDate);
    return this.http.get<Page<any>>(`${this.baseUrl}/tableTransactionErr`, { params });
  }

  getCountTransactionSucandErr( startDate?: Date, endDate?: Date): Observable<TransactionStatus> {
    let params = new HttpParams()
    if (startDate && endDate) {
      params = params.set('startDate', this.formatDate.formatDateForApi(startDate));
      params = params.set('endDate', this.formatDate.formatDateForApi(endDate));
    }
     return this.http.get<TransactionStatus>(`${this.baseUrl}/countStatus`, { params });
  
  }
  

  getTransactions(searchType: string, query: string, page: number, size: number): Observable<Page<any>> {
    const params = new HttpParams()
      .set('searchType', searchType)
      .set('query', query)
      .set('page', page.toString())
      .set('size', size.toString());
    return this.http.get<Page<any>>(`${this.baseUrl}/getAllTransactions`, { params });
  }


}



