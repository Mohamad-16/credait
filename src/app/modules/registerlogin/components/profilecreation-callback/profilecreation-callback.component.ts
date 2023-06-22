import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Value } from 'src/app/data/service/DTOs/common';
import { UserServices } from 'src/app/data/service/user.services';

@Component({
  selector: 'app-profilecreation-callback',
  templateUrl: './profilecreation-callback.component.html',
  styleUrls: ['./profilecreation-callback.component.scss']
})
export class ProfilecreationCallbackComponent implements OnInit {

  constructor(public userService:UserServices,public route:Router) { }

  ngOnInit(): void {
  }
  profileCallBack(setupOption){
    const params:any ={}
    params.setupOption = setupOption
    this.userService.profileCallBack(params).subscribe((res:any)=>{
      if(res && setupOption === 'INSTANT'){
        this.route.navigate(['/profile-setup/profile-register']);
      }else if(res && setupOption === 'LATER'){
        this.route.navigate(['/home'])
      }
    })
  }
}
