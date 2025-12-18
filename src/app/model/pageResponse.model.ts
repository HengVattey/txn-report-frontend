export interface Isearch {
    type: string;
}
export interface Page<T> {
  content: T[];
  totalElements: number;
}
export interface TransactionStatus {
  successCount: number;
  errorCount: number;
}
export interface TransactionDashboard extends TransactionStatus {
  successTransactions: Page<any>; 
  errorTransactions: Page<any>;
  transactions: Page<any>; 
}
export interface ContenFull{
content:Content[];
pageable:Pageable[];
totalElements:number;
totalPages:number;
last:boolean;
number:number;
size:number;
sort:Sort;
numberOfElements:number;
first:number;
empty:boolean;
}
export interface Content{
id:number;
xref:string;
fccRef:string;
txnHash:string;
phases:Phases[];
}
export interface Contents{
id:number;
xref:string;
fccRef:string;
txnHash:string;
transactionAmount:string;
txnType:string;
status:string;
createdAt:string;
transferType:string;
//Source
srcBankCode:string;
srcAccNo:string;
srcAccCcy:string;
srcAccName:string;
//Destination
destBankCode:string;
destAccNo:string;
destAccCcy:string;
destAccName:string;
createdBy:string;
updatedAt:string;
updatedBy:string;
khqrMerchantStatus:string;
}

export interface Phases{
id:number;
phaseStep:string;
txnId:string;
resCode:string;
resMark:string;
exception:string;
createdAt:string;
phaseRemark:string;
}
export interface Pageable{
}
export interface Sort{
sorted:boolean;
unsorted:boolean;
empty:boolean;
}
export interface PagedResponse<T>{
content:T[];
totalElements:number;
totalPages:number;
number:number;

}







