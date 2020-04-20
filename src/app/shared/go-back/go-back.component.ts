import {Component, Input, OnInit} from '@angular/core';
// import { StateService } from 'ui-router-ng2';

@Component({
  selector: 'app-go-back',
  templateUrl: './go-back.component.html',
  styleUrls: ['./go-back.component.scss']
})
export class GoBackComponent implements OnInit {

  @Input() public isShowNoLogin:boolean;

  // constructor(private state: StateService) { }

  ngOnInit() {
  }
  back() {
  //   if(this.isShowNoLogin)
  //     // this.state.go('login.Home');
  //   // else
  //     // window.history.back();
  }
}
