import { Component, ViewChild } from '@angular/core';
import { ConfirmDialog } from "primeng/confirmdialog";
import { AuthService } from '../authentication/auth.service';
import { ConfirmationService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { Ripple, RippleModule } from 'primeng/ripple';
import { AvatarModule } from 'primeng/avatar';
import { StyleClass } from 'primeng/styleclass';
import { Drawer, DrawerModule } from 'primeng/drawer';

@Component({
  selector: 'app-navigation',
  standalone:true,
  imports: [ ButtonModule, RippleModule, AvatarModule,
    DrawerModule, ButtonModule, AvatarModule],
  templateUrl: './navigation.html',
  styleUrl: './navigation.css'
})
export class Navigation {


 visible: boolean = false;

constructor(private authService:AuthService,private confirmationService: ConfirmationService){}
confirmLogout(event: Event) {

        this.confirmationService.confirm({
            target: event.target as EventTarget,
            message: 'Are you sure that you want to log out?',
            header: 'Confirmation',
            closable: true,
            closeOnEscape: true,
            icon: 'pi-share-alt',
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
