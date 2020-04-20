import { Component, OnInit,ViewContainerRef } from '@angular/core';
// import { Transition, StateService } from "ui-router-ng2";

@Component({
  selector: 'app-sign-mobile',
  templateUrl: './sign-mobile.component.html',
  styleUrls: ['./sign-mobile.component.scss']
})
export class SignMobileComponent implements OnInit {
  // state: StateService;
  // constructor(private trans: Transition, public vcr: ViewContainerRef) {
    // this.state = this.trans.router.stateService;
// }

  ngOnInit() {
  }
  mobileRegis() {
    // this.state.go('login.registration');
  }

}
