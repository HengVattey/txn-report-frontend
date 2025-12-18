import { Component, Input, OnInit} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserActivityService } from './service/user-activity.service';
import { Sidebar } from "./sidebar/sidebar";
import { Footer } from "./footer/footer";
import { AuthService } from './authentication/auth.service';


@Component({
  selector: 'app-root',
  standalone:true,
  imports: [FormsModule, CommonModule, Sidebar, RouterOutlet, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App implements OnInit{

@Input()  isLoggedIn = false;
   
  constructor( private auto:UserActivityService, public authService:AuthService){}
  ngOnInit(): void {
  this.auto.initListener();
   //this.isLoggedIn=  !!localStorage.getItem('token');
  }



  ngAfterViewInit(){
    
  }



}
