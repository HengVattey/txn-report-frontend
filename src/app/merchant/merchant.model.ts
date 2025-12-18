export interface Merchant{
content:Content[];
totalPage:number;
totalElements:number;
}

export interface Content{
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
//phases:Phases[];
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
