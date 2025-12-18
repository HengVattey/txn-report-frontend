import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit, ViewChild } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { Drawer, DrawerModule } from 'primeng/drawer';
import { Avatar } from "primeng/avatar";
import { AuthService } from '../authentication/auth.service';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone:true,
  imports: [DrawerModule, ButtonModule,CommonModule, Avatar, RouterLink, RouterLinkActive],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar implements OnInit{
    @ViewChild('drawerRef') drawerRef!: Drawer;
 closeCallback(e:any): void {
        this.drawerRef.close(e);
    }
    visible: boolean = false;
constructor( public authService:AuthService){}
  ngOnInit(): void {
   this.getUserName();
  // console.log(localStorage.getItem('username')|| '');
  }

isLogOut():void{
this.authService.logout();
}
getUserName():string{
//  return this.authService.getUserName();
 return sessionStorage.getItem('username') || '';
}

}
