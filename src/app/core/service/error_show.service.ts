import {Injectable} from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpClient } from '@angular/common/http';
import { MESSAGES, snakBarTimeOut } from 'src/app/app.constants';

@Injectable({
    providedIn:'root'
})
export class ErrorshowService {
    // state: any;
    constructor(public http: HttpClient,private snackBar:MatSnackBar) {
        //TODO
        // this.state = this.router.stateService;
    }

    Showerror(Errorcode): string {
        let error_message;
        if (Errorcode == 401) {
            error_message = MESSAGES.msg["ERR1"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
            // App.authToken='';
            // App.userId='';
            localStorage.clear();
            // this.state.go('login.Home');
        }
         else if (Errorcode == 411) {
            error_message = MESSAGES.msg["ALERT1"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
        else if (Errorcode == 405) {
            error_message = MESSAGES.msg["ALERT2"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
        else if (Errorcode == 415) {
            error_message = MESSAGES.msg["ALERT3"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
        else if (Errorcode == 414) {
            error_message = MESSAGES.msg["ALERT4"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
        else if (Errorcode == 417) {
            error_message = MESSAGES.msg["ALERT5"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
        else if (Errorcode == 442) {
            error_message = MESSAGES.msg["ALERT6"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
        else if (Errorcode == 419) {
            error_message = MESSAGES.msg["ALERT7"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
       else if (Errorcode == 444) {
            error_message = MESSAGES.msg["ALERT8"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
        else if (Errorcode == 445) {
            error_message = MESSAGES.msg["ALERT9"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
        else if (Errorcode == 403) {
            error_message = MESSAGES.msg["ALERT10"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
        else if (Errorcode == 410) {
            error_message = MESSAGES.msg["ALERT12"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
        else if (Errorcode == 411) {
            error_message = MESSAGES.msg["ALERT13"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
        else if (Errorcode == 407) {
            error_message = MESSAGES.msg["ALERT14"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
        else if (Errorcode == 408) {
            error_message = MESSAGES.msg["ALERT15"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
        else if (Errorcode == 409) {
            error_message = MESSAGES.msg["ALERT21"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
        else if (Errorcode == 480) {
            error_message = MESSAGES.msg["ALERT22"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
        else if (Errorcode == 423) {
            error_message = MESSAGES.msg["ALERT23"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
        else if (Errorcode == 474) {
            error_message = MESSAGES.msg["ALERT24"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
        else if (Errorcode == 450) {
            error_message = MESSAGES.msg["ALERT25"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
        else if (Errorcode == 471) {
            error_message = MESSAGES.msg["ALERT26"];
            this.snackBar.open(error_message, null, {duration: snakBarTimeOut});
        }
        return error_message;
    }
}