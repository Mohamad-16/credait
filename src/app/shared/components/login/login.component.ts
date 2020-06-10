import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { MESSAGES, snakBarTimeOut } from 'src/app/app.constants';
import { ValidationHelper } from 'src/app/utils/validation-helper';
import { App } from 'src/app/app.common';
import { Router } from '@angular/router';
import { UserServices } from 'src/app/data/service/user.services';
import { SpinnerService } from 'src/app/data/service/spinner.service';
import { MapService } from 'src/app/data/service/map.service';
import { ErrorshowService } from '../../../data/service/error_show.service';
import { REGEX } from 'src/app/data/service/regex.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  public isMain;
  userName: string;
  password: string;
  // state: StateService;
  errorMap: any;
  passwordStatus:any=false;
  loginStatusCode: any;
  isBusy: boolean;
  capsLock = true;
  // public dialogRef: MdDialogRef<any>;


  // trans: Transition;
  constructor(public dialog: MatDialog,
    // public vcr: ViewContainerRef,
    private userService: UserServices,
    // private router: UIRouter,
    private snackBar: MatSnackBar,
    public ErrorshowService: ErrorshowService,
    private router : Router,
    // private translate: TranslateService,
    private spinner: SpinnerService) {
    this.isMain = false;
    // this.state = this.router.stateService;
    // translate.use('en');
    this.errorMap = new MapService();
  }

  ngOnInit() {
  }

  processKeyUp(e) {

    if (e.key === 'CapsLock') {
      // this.capsLock =! this.capsLock;
      if (this.capsLock === false) {
        this.snackBar.open(MESSAGES.msg["ALERT35"], null, { duration: snakBarTimeOut });
      } else {
        this.snackBar.open(MESSAGES.msg["ALERT36"], null, { duration: snakBarTimeOut });
      }

    }
  }

  signIn(): void {
    // const config = new MdDialogConfig();
    // config.viewContainerRef = this.vcr;
    // let dialogRef = this.dialog.open(SigninPopupComponent);
  }

  isCheckValid(event) {
    const e = <KeyboardEvent>event;
    // raj fix
    if (e.keyCode === 86 && e.ctrlKey === true) {
      if (this.userName) {
        this.userName = this.userName.trim();
      }
    }
    if (event.keyCode === 32) {
      event.preventDefault();
    }
  }

  isCheck(event){
    console.log(this.userName)
    let regexp = new RegExp(REGEX.allPhone);
    let regexp1 = new RegExp(REGEX.email);
    if (!regexp.test(this.userName)) {
      this.errorMap.put("userName",MESSAGES.msg["ERR8"]);
      console.log(MESSAGES.msg["ERR8"])
    }
    else if(!regexp1.test(this.userName)){
      this.errorMap.put("userName",MESSAGES.msg["ERR8"]);
      console.log(MESSAGES.msg["ERR8"])
    }
    else{
      this.errorMap.remove("userName");
    }
  }
 

  login() {
    if (ValidationHelper.isNullOrEmpty(this.userName) && ValidationHelper.isNullOrEmpty(this.password)) {
      // var error_message = MESSAGES.msg["MSG59"];
      this.snackBar.open(MESSAGES.msg.ALERT27, null, { duration: snakBarTimeOut });
      return;
    }
    else if (ValidationHelper.isNullOrEmpty(this.userName) && !ValidationHelper.isNullOrEmpty(this.password)) {
      // var error_message = MESSAGES.msg["MSG60"];
      this.snackBar.open(MESSAGES.msg.ALERT28, null, { duration: snakBarTimeOut });
      return;
    }
    else if (!ValidationHelper.isNullOrEmpty(this.userName) && ValidationHelper.isNullOrEmpty(this.password)) {
      // var error_message = MESSAGES.msg["MSG61"];
      this.snackBar.open(MESSAGES.msg.ALERT29, null, { duration: snakBarTimeOut });
      return;
    }

    if (!ValidationHelper.isNullOrEmpty(this.userName) && !ValidationHelper.isNullOrEmpty(this.password)) {
      this.isBusy = true;
      var registerId = localStorage.getItem('deviceToken') || '';
      var deviceInfo = JSON.parse(localStorage.getItem('deviceInfo'));
      if (registerId) {
        deviceInfo.deviceToken = registerId;
      }
      this.userService.userLogin(this.userName, this.password, deviceInfo).subscribe(
        (response) => {
          App.authToken = response.authorization;
          App.userId = response.userId;
          localStorage.setItem('libAddId', App.userId);
          if (response.profileSetup) {
            App.isProfileSetup = 'true';
            App.currentState = '';
            App.isOTPSignin = 'false';
            App.registerData = '';
            //TODO
            this.router.navigate(['/home']);
            // this.router.navigate(['/'])
            // this.state.go('app.CredaitHome.profilePage', { canShowWelcomeMsg: false });
          } else {
            App.isProfileSetup = 'false';
            App.registerData = '';
            this.router.navigate(['/profile-setup']);
            // this.state.go('app.profileSelection');
          }
          // this.isBusy = false;
        },
        (error) => {
          this.isBusy = false;
          if (error.status == 415) {
            this.password = '';
          }
          this.ErrorshowService.Showerror(error.status);
        }
      );
    }
  }

  reset(){
    this.passwordStatus=true;
     this.router.navigate(['registerlogin/forgot']);
  }
  backTologin(){
    this.passwordStatus=false;
    this.router.navigate(['registerlogin']);
  }
}
