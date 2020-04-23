import { Component, OnInit,ViewContainerRef } from '@angular/core';
// import { Transition, StateService } from "ui-router-ng2";
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-mobile',
  templateUrl: './sign-mobile.component.html',
  styleUrls: ['./sign-mobile.component.scss']
})
export class SignMobileComponent implements OnInit {
  // state: StateService;
  constructor(private router:Router) {
}

  ngOnInit() {
  }
  mobileRegis() {
    this.router.navigate(['/registerlogin/registration-mobile'])
    // this.state.go('login.registration');
  }

}
