import { TrasactionServices } from '../service/transactionServices.service';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { PaginatorModule } from 'primeng/paginator';
import { TableModule } from 'primeng/table';
import { Content, Isearch, Phases } from '../model/pageResponse.model';
import { Select } from 'primeng/select';
import { CommonModule } from '@angular/common';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { SelectButton } from 'primeng/selectbutton';
import { TreeTableModule } from 'primeng/treetable';
import { ProgressBar } from 'primeng/progressbar'; 
import { Toast, ToastModule } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { AuthService } from '../authentication/auth.service'; 
import { ConfirmDialog } from 'primeng/confirmdialog';
import { TransactionPhase } from '../shared/service/transaction-phase';
@Component({
  selector: 'app-transaction-report',
  standalone:true,
  imports: [
    FormsModule,
    HttpClientModule,
    TableModule,
    PaginatorModule,
    InputTextModule, Select,
    CommonModule,
    Dialog, ButtonModule,
    AvatarModule,
    SelectButton,
    TreeTableModule,
    ProgressBar,
    Toast,
    ConfirmDialog, ToastModule
],
  providers: [ConfirmationService, MessageService],
  templateUrl: './transactionReport.html',
  styleUrl: './transactionReport.css'
})

export class transactionReport implements OnInit{
searchTypes: Isearch[] | undefined;
selected: Isearch | undefined;
contents:Content[]=[];
searchType:string="";
txtSearch:string="";
page:number=0;
pageSize:number=5;
totalRecords:number=0;
getType:string="";
selectedSize: any = undefined
loadings:boolean=true;
visible: boolean = false;
okStatus:boolean=true;
transactionPhases: Phases[]=[];
  
constructor(private transactionServices:TrasactionServices,
  private authService:AuthService,
  private confirmationService: ConfirmationService,
  private messageService: MessageService,
  private transactionPhaseService:TransactionPhase
  )
{}
showPhaseDetails(content: any): void {
  if (content.phases && content.phases.length > 0) {
    this.visible = true; 
    return;
 }

  this.transactionPhaseService.getDetailsPhase(content.id).subscribe({
    next: (phasesData) => {
      content.phases = phasesData;
      this.visible = true;
      this.transactionPhases=content.phases;
    },
    error: (err) => {
    console.error('Failed to load transaction phases:', err);
    }
  });
}
isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }
logout(){
    return this.authService.logout();
  
  }
show() {
        this.messageService.add({ severity: 'info', summary: 'Info', detail: 'Message Content', life: 3000 });
}
  onSearchTypeChange() {
      this.txtSearch = '';
      this.getType=this.selected?.type || "";
  }
  onSearchInput(){
  this.loadUsers();
  }
ngOnInit(): void {
   this.searchTypes = [
            { type: 'Flexcube' },
            { type: 'Hash' },
            { type: 'Xref' }, 
        ];
//Set default placeholder to searchType
    this.selected = this.searchTypes[0];
    this.loadUsers();
}
loadUsers(){
  this.loadings=true;
//Log to see selectedType
  console.log("Type Selected="+ this.selected?.type);
  this.transactionServices.getTransactions(this.selected?.type || "",this.txtSearch,this.page, this.pageSize).subscribe(response=>{ 
  this.contents=response.content;
  this.totalRecords=response.totalElements;
  this.loadings=false;

  },(error)=>{
  //Handle when error
    this.okStatus=error.ok;
    this.messageService.add({ 
      severity: 'error', 
      summary: 'Error',
      detail: 'Server Down!',
      life: 3000 });
      this.logout();
   // console.log(error.ok);
    this.loadings=false;
  } );
}

onSearch(){
  this.page=0;
  this.loadUsers();
}

onPageChange(event:any){
this.page=event.page;
this.pageSize=event.rows;
this.loadUsers();
}

confirmLogout(event: Event) {
        this.confirmationService.confirm({
            target: event.target as EventTarget,
            message: 'Are you sure that you want to log out?',
            header: 'Confirmation',
            closable: true,
            closeOnEscape: true,
            rejectButtonProps: {
                label: 'Cancel',
                severity: 'primary',
                outlined: true,
            },
            acceptButtonProps: {
                label: 'LogOut',
            },
            accept: () => {
                 this.authService.logout();
            },
            reject: () => {
            },
        });
 }

}
