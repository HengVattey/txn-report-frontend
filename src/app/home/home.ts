import { Component, OnInit } from '@angular/core';
import { Doughnut } from "../doughnutTransaction/doughnut";
import { transactionReport } from "../transactionReport/transactionReport";
import { CardModule } from 'primeng/card';
import { MenuItem } from 'primeng/api';
import { ButtonModule } from "primeng/button";
import { Router, RouterOutlet } from '@angular/router';
import { DrawerModule } from 'primeng/drawer';
import { RippleModule } from 'primeng/ripple';
import { AvatarModule } from 'primeng/avatar';
import { Footer } from "../footer/footer";


@Component({
  selector: 'app-main',
  standalone:true,
  imports: [Doughnut, transactionReport, CardModule, ButtonModule, ButtonModule, RippleModule, AvatarModule,
    DrawerModule, ButtonModule, AvatarModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {   
visible: boolean = false;
constructor(private router: Router){}
 startDate: Date | null = null;
  endDate: Date | null = null;

  onDateRangeSelected() {
    if (this.startDate && this.endDate) {
      // Do something with the selected range
      console.log('Valid range:', this.startDate, this.endDate);
    }
  }
   items: MenuItem[] | undefined;
    ngOnInit() {
        this.items = [
            {
                label: 'Options',
                items: [
                    {
                        label: 'Transaction Report',
                        icon: ' pi pi-caret-right',
                        // routerLink :'login'
                        command: () => this.router.navigate(['home'])
                    },
                    {
                        label: 'Transaction Merchent',
                        icon: ' pi pi-caret-right',
                        command:()=> this.router.navigate(['merchent'])
                    }
                ]
            }
        ];
    }

}
