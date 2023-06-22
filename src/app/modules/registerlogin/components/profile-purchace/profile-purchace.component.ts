import { Params, Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { UserServices } from 'src/app/data/service/user.services';

@Component({
  selector: 'app-profile-purchace',
  templateUrl: './profile-purchace.component.html',
  styleUrls: ['./profile-purchace.component.scss']
})
export class ProfilePurchaseComponent implements OnInit {

  constructor(public userService:UserServices,public route : Router) { }

  ngOnInit(): void {
  }
  profilePurchace(value:string){
    const params:any ={}
    params.userType = value
    this.userService.profilePurchace(params).subscribe((res:any)=>{
      if(res && value ==='CANDIDATE'){
        this.route.navigate(['/profile-setup/profile-register'])
      }
      else if(res && value === 'RECRUITER'){
         this.route.navigate(['/registerlogin/purchace-token'])
      }
    })
  }

}
