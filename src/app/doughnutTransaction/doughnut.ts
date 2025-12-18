import { Contents, Phases } from '../model/pageResponse.model';
import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// PrimeNG Modules
import { ChartModule } from 'primeng/chart';
import { DatePickerModule } from 'primeng/datepicker';
import { ProgressBarModule } from "primeng/progressbar";
import { Table, TableModule } from 'primeng/table';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { TrasactionServices } from '../service/transactionServices.service'; 
import { Content } from '../model/pageResponse.model';
import { TransactionPhase } from '../shared/service/transaction-phase';
import { SelectDate } from "../shared/components/select-date/select-date";

@Component({
  selector: 'app-doughnut',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    // PrimeNG
    ChartModule,
    DatePickerModule,
    ProgressBarModule,
    TableModule,
    PaginatorModule,
    ButtonModule,
    DialogModule,
    SelectDate
],
  templateUrl: './doughnut.html',
  styleUrls: ['./doughnut.css']
})

export class Doughnut implements OnInit {
  loading:boolean=true;
  startDate?: Date;
  endDate?: Date;
  minEndDate?: Date;
  maxEndDate?: Date;
  chartData: any = null;
  chartOptions: any;
  successTransactions:Content[] = [];
  errorTransactions: any[] = [];
  successPaginator: PaginatorState = { page: 0, rows: 4, first: 0, pageCount: 0 };
  errorPaginator: PaginatorState = { page: 0, rows: 4, first: 0, pageCount: 0 };
  visible: boolean = false; 
  contentSuccess:Contents[]=[];
  eachContentSUC?:Contents;
  contentError:Contents[]=[];
  eachContentERR?:Contents;
  countSuc:number=0;
  countErr:number=0;
  page:number=0;
  pageSize:number=4;
  transactionPhases: Phases[]=[];
  @ViewChild('dt') table!: Table;
  constructor(private transactionServices: TrasactionServices,
             private transactionPhase:TransactionPhase) {}
  ngOnInit(): void { 
  this.initializeChartOptions();  
    this.transactionCountSucAndErr(); 
    this.loadTableError();
    this.loadTableSuccess();
    this.onEndDateSelect();
  }
  showPhaseDetails(content: any): void {
  this.eachContentSUC=content;
  this.eachContentERR=content;
  console.log("  Contents=  ",this.eachContentSUC);
  if (content.id > 0) {
    this.visible = true; 
  }
  this.transactionPhase.getDetailsPhase(content.id).subscribe({
    next: (phasesData:Phases[]) => {
    this.visible = true;
    this.transactionPhases=phasesData;
    console.log(this.transactionPhases);
    },
    error: (err) => {
      console.error('Failed to load transaction phases:', err);
      
    }
  });
  }
  transactionCountSucAndErr(): void {
    this.chartData = null; 
    this.transactionServices.getCountTransactionSucandErr( this.startDate, this.endDate)
      .subscribe({
        next: data => {
        console.log(data);
          this.updateChart(data.successCount, data.errorCount);
          this.loading=false;
        },
        error: err => {
          this.loading=false;
        }
      });
      
  }
  onPageChangeSuc(event:any): void {
  this.page=event.page;
  this.pageSize=event.rows;
  this.loadTableSuccess();
  }
  onPageChangeErr(event:any): void {
  this.page=event.page;
  this.pageSize=event.rows;
  this.loadTableError();
  }
 
  
  onEndDateSelect(): void {
    this.onDateChange();
  }

  private onDateChange(): void {
    if (this.startDate && this.endDate) {
          this.loading=true;
          this.countSuc=0;
          this.countErr=0;
          this.contentSuccess=[];
          this.contentError=[];

      this.successPaginator.first = 0;
      this.errorPaginator.first = 0;
      this.transactionCountSucAndErr();
      this.loadTableError();
      this.loadTableSuccess();
    
    }
  }

  private updateChart(successCount: number, errorCount: number): void {
    this.countSuc=successCount;
    this.countErr=errorCount;
    this.chartData = {
      labels: ["Success", "Error"],
      datasets: [
        {
          data: [successCount, errorCount],
          backgroundColor: ["#222a77", "rgba(167, 7, 7, 0.863)"],
          hoverBackgroundColor: ["#184579ff", "#ee2222ff"]
        },
      ],
    };
  }

  private initializeChartOptions(): void {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--text-color');
    this.chartOptions = {
        cutout: '60%', 
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    color: textColor,
                    usePointStyle: true
                }
            },
            tooltip: {
                callbacks: {
                    label: function(context: any) {
                        let label = context.label || '';
                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed !== null) {
                            label += new Intl.NumberFormat('en-US').format(context.parsed);
                        }
                        return label;
                    }
                }
            }
        }
    };
  }

 loadTableSuccess():void{
  this.transactionServices.getTableTransactionSuc(this.page,this.pageSize
    ,this.startDate,this.endDate).subscribe(
    {
    next: (transactionSuc) => {
        this.contentSuccess=transactionSuc.content;
    },
    error: (err) => {
      console.error('Failed to load transaction phases:', err); 
    }
  }
);
 }

 loadTableError():void{
  this.transactionServices.getTableTransactionErr(this.page,this.pageSize
    ,this.startDate,this.endDate).subscribe(
    {
    next: (transactionErr) => {
      this.contentError=transactionErr.content;
    },
    error: (err) => {
      console.error('Failed to load transaction phases:', err); 
    }
  }
);  
 }

}

