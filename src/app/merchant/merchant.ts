import { Component, OnInit } from '@angular/core';
import { CardModule } from 'primeng/card';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { MerchantService } from './merchant.service';;
import { SelectDate } from '../shared/components/select-date/select-date';
import { Content, Merchant } from './merchant.model';
import { TableModule } from "primeng/table";
import { Dialog } from "primeng/dialog";
import { TransactionPhase } from '../shared/service/transaction-phase';
import { Phases } from '../shared/model/transactionPhase.model';
import { ChartModule } from 'primeng/chart';
import { PanelModule } from 'primeng/panel';
import { Paginator } from "primeng/paginator";
import { ProgressBar } from "primeng/progressbar";



@Component({
  selector: 'app-merchant',
  standalone:true,
  imports: [CardModule, PanelModule, ChartModule, ButtonModule, CommonModule, SelectDate, TableModule, Dialog, Paginator, ProgressBar],
  templateUrl: './merchant.html',
  styleUrl: './merchant.css'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         
})
export class MerchantComponent implements OnInit{
content:Content[]=[];
page:number=0;
pageSize:number=4;
startDate?: Date ;
endDate?: Date ;
visible: boolean = false;
transactionPhases: Phases[]=[];
totalMerchant?:number;
totalRecords?:number;
loadings:boolean=true;

constructor(private merchantService:MerchantService,
              private transactionPhaseService:TransactionPhase
){}
  ngOnInit(): void {
    this.getMerchantTransaction();
   
  }  
  onDateRangeSelected() {
    if (this.startDate && this.endDate) {
   this.getMerchantTransaction();

      console.log('Date range selected:', this.startDate, this.endDate);
    }
  }

getMerchantTransaction():void{
  this.loadings=true;
     this.merchantService.getMerchantTransaction(this.page,this.pageSize, this.startDate, this.endDate).subscribe((data:Merchant)=>{
        this.content=data.content;
        this.totalRecords=data.totalElements;
        console.log( " total =", this.totalRecords);
        this.loadings=false; 
       
      });
}

showPhaseDetails(content:any):void{
if (content.phases && content.phases.length > 0) {
    this.visible = true; 
    return;
}

  this.transactionPhaseService.getDetailsPhase(content.id).subscribe({
    next: (phasesData) => {
      content.phases = phasesData;
      this.visible = true;
      this.transactionPhases=content.phases;
      console.log(" aaaa", content.id);
      console.log("jsdjkksdkdj", this.transactionPhases);
    },
    error: (err) => {
    console.error('Failed to load transaction phases:', err);
    }
  }); 

}


onPageChange(event:any){
this.loadings=true;
this.page=event.page;
this.pageSize=event.rows;
this.getMerchantTransaction();
}





}
