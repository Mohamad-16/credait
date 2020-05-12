import {Component, OnInit, ViewContainerRef} from '@angular/core';
import {MatDialogRef, MatDialog} from "@angular/material/dialog";
import {RequestContact} from 'src/app/data/service/DTOs/search'
import {SearchServices} from 'src/app/data/service/search.services'
import { MESSAGES, snakBarTimeOut} from 'src/app/app.constants';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import {MatSnackBar} from '@angular/material/snack-bar';
//import {UIRouter} from "ui-router-ng2";
import {App} from "src/app/app.common";
import {Utils} from "src/app/utils/Utils";
import * as moment from "moment";
import {ErrorshowService} from "src/app/data/service/error_show.service";
// import { DatePickerOptions, DateModel } from 'ng2-datepicker';
//import {CalendarDate} from "ng2-datepicker/src/components/ng2-datepicker.component";
declare var $:any;

@Component({
    selector: 'app-request-contact-detail-popup',
    templateUrl: './request-contact-detail-popup.component.html',
    styleUrls: ['./request-contact-detail-popup.component.scss']
})
export class RequestContactDetailPopupComponent implements OnInit {
    requestContact = new RequestContact();
    searchId : string;
    isBusy:boolean=false;
    selectedUserId:string;
    isEnableSend:boolean=false;
    public form: FormGroup;
    currentDate:Date;
   // options: DatePickerOptions;
    locale;
    autoApply:boolean;
    yearPicker;

    requestDate:any;
    public minDate;



    constructor(public dialogRef: MatDialogRef<RequestContactDetailPopupComponent>,
                private searchService : SearchServices,
                public vcr: ViewContainerRef,
                public dialog: MatDialog,
                //private router: UIRouter,
                public ErrorshowService:ErrorshowService,
                private snackBar:MatSnackBar,
                private fb: FormBuilder) {
        //this.options = new DatePickerOptions();
        this.currentDate=new Date();
        // this.locale=moment.locale();
        this.autoApply = false;
        this.yearPicker = false;
        // console.log("set locale",this.locale);
       // this.options.minDate=this.currentDate;
       // this.options.initialDate = this.currentDate;
        // this.options.locale=this.locale;
        //this.options.firstWeekdaySunday = true;
    }

    ngOnInit() {
        this.minDate = new Date();
        $('#date').keydown(function(e) {
            e.preventDefault();
            return false;
        });
        this.form = this.fb.group ( {
            subject: [null , Validators.compose ( [ Validators.required ] )],
            message: [null , Validators.compose ( [ Validators.required ] )],
            date: [null , Validators.compose ( [ Validators.required ] )]
        } );
    }

    sendContactRequest(){
        this.isBusy = true;
        this.searchId = App.searchId;
        // var ISOFormat = moment(JSON.stringify(this.requestDate.formatted));
        // this.requestContact.expireDate = moment(JSON.stringify(this.requestDate.formatted),"YYYY-MM-DDT23:59:59.999").format("YYYY-MM-DDT23:59:59.999");
        this.requestContact.expireDate = moment(this.requestDate).format("YYYY-MM-DDT23:59:59.999");
        // console.log("ISO DATE FORMAT", ISOFormat);
        // console.log("ISO DATE string", JSON.stringify(this.requestDate.formatted));
        // console.log("Final", JSON.stringify( this.requestContact.expireDate));
        this.requestContact.searchId = this.searchId;
        Utils.cleanObject(this.requestContact);
        this.searchService.RequestContactDetail(this.requestContact,this.selectedUserId).subscribe(
            resp =>{
                this.isBusy = false;
                // this.options.initialDate=this.requestContact.expireDate;
                // this.options.maxDate=this.requestContact.expireDate;
                // console.log("max date",this.options.initialDate,this.options.maxDate);
                this.dialogRef.close(resp);
            },
            error =>{
                this.isBusy = false;
                this.ErrorshowService.Showerror(error.status);
            }
        )
    }

    onType(event){
        event.preventDefault();
    }

    done() {
        this.dialogRef.close();
    }

}
