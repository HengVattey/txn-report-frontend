import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Phases } from '../model/transactionPhase.model';
import { envrioment } from '../../../environment/enviroment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class TransactionPhase {
private baseUrl = envrioment.transactionUrl;
constructor(private http:HttpClient){}
  getDetailsPhase(txnId:number):Observable<Phases[]> {
    return this.http.get<Phases[]>(`${this.baseUrl}/${txnId}` );
  }


}
