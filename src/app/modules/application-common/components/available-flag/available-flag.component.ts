import {Component, OnInit, Input, EventEmitter, Output,ChangeDetectionStrategy,ElementRef, ViewChild} from '@angular/core';
import { GooglePlaceDirective } from 'ngx-google-places-autocomplete';
import { MatDialogRef, MatDialog } from '@angular/material/dialog';
import { AlertPopupComponent } from 'src/app/shared/components/alert-popup/alert-popup.component';
import { App } from 'src/app/app.common';
declare var $: any;
declare var jQuery: any;

@Component({
  selector: 'app-available-flag',
  templateUrl:  './available-flag.component.html',
  styleUrls: ['./available-flag.component.scss'],
  changeDetection:ChangeDetectionStrategy.OnPush
})

export class AvailableFlagComponent implements OnInit {
  mobnum:string;
  @Output() validatorEmit = new EventEmitter();
  @Input()
  userProfile : any;
  flag=false;
  dialogRef: MatDialogRef<AlertPopupComponent>;
  @ViewChild("placesRef") placesRef : GooglePlaceDirective;
  constructor(private element: ElementRef,public dialog:MatDialog) {
   }

  ngOnInit() {
    $('#location').keypress(function(event) {
      if (event.keyCode == 13) {
        event.preventDefault();
      }
    });

    //popup related code show in this function

    // ------ uncomment for production ... hiding popup for testing only --------
    if(!this.userProfile)
      this.popupActivate();
  }

  showPopUp = true; // default is true

  //this function used for show popup in registeration page
  popupActivate(){
    // var url = window.location.href;
    // var origin   = window.location.origin;

    // if(origin.includes('localhost')){
    //   var hashes = url.split("0/")[1];
    // }else{
    //   var hashes = url.split("m/")[1];
    // }

    // if(hashes == "profile-setup"){
    //   this.showPopUp = false;
    // }else{
    //   this.showPopUp = true;
    // }
    this.dialogRef = this.dialog.open(AlertPopupComponent, {
      disableClose:true,width:"440px",
      data: {name: "alertPopup", type: "success"}
    });
    const context = this;
  }

  closePupup(){
    // Get the modal
    var modal = document.getElementById('myModal');
    modal.style.display = "none";

  }


  locationChanged(value : string):void{
    this.userProfile.location = value;
  }
  getAddress(event: any){
    var address = event['formatted_address'];
    this.userProfile.location = address;
    //this.validatorEmit.emit(false);
    setTimeout(() =>{
      var fileUpload = $(this.element.nativeElement).find("input[type='text']");
      this.flag=true;
      fileUpload.trigger("click");
    },500)
  }

  check():void {

  }

  triggerClick(){
    // alert('click')
    if(this.flag){
     // this.validatorEmit.emit(false);
    }else{
     // this.validatorEmit.emit(true);
    }

  }

  isEnter(event){
    if (event.keyCode == 13) {
      event.preventDefault();
    }
  }
  isCheckValue(){
    this.flag = false;
    if(this.userProfile.location){
      // this.validatorEmit.emit(false);
    }else {
      //this.validatorEmit.emit(true);
    }
  }

  onSelectPlace(event){
    this.userProfile.location = event;
    this.isAllChecked();
  }

  isAllChecked(){
    if(this.userProfile.flag.full && this.userProfile.flag.part && this.userProfile.flag.freelance && this.userProfile.experienceLevel && this.userProfile.location){
      this.validatorEmit.emit(false);
     // alert("FFF")
    }
    else{
      this.validatorEmit.emit(true);
    }
  }
}
