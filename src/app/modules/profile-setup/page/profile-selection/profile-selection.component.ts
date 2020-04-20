import { Component,OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { SharedUserProfile } from 'src/app/core/service/shared-user-profile.service';



@Component({
  selector: 'app-profile-selection',
  templateUrl: './profile-selection.component.html',
  styleUrls: ['./profile-selection.component.scss']
})

export class ProfileSelectionComponent implements OnInit {

  constructor(private sharedUserProfile : SharedUserProfile){
  }


  ngOnInit() {
  }

  private minimumLength(control: FormControl) {
    if (!control.value.length) {
      return {
        'minimumLength': true
      };
    }
    return undefined;
  }

  // uiSref="app.profileSetup"
  individualProfile(){
    // this.router.stateService.go('app.profileSetup');
  }
  //uiSref="app.CompanyRegistrationComponent"
  companyProfile(){
    // this.router.stateService.go('app.CompanyRegistrationComponent');
  }
}


