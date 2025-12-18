import { HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Merchant } from "./merchant.model";

 
export interface Imerchant{


  formatDateForApi( date: Date): string;
  verifyDate(page: number, size: number, startDate?: Date, endDate?: Date):HttpParams;
  getMerchantTransaction(page: number, size: number, startDate?: Date, endDate?: Date):Observable<Merchant>;
  


}










