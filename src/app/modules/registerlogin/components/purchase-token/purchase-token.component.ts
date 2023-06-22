import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserServices } from 'src/app/data/service/user.services';

@Component({
  selector: 'app-purchase-token',
  templateUrl: './purchase-token.component.html',
  styleUrls: ['./purchase-token.component.scss']
})
export class PurchaseTokenComponent implements OnInit {
  isReg: boolean;

  constructor(public userService:UserServices,public route: Router) { }

  ngOnInit(): void {
  }
  purchase(orgType){
    const params:any ={}
    params.orgType = orgType
    this.userService.purchace(params).subscribe((res:any)=>{
      if(res && orgType === 'SMALL'){
        this.route.navigate(['/registerlogin/mypay',{isCategory : 'profile' }])
      }else if(res && orgType === 'ENTERPRISE'){
        this.isReg=!this.isReg;
      }
    })
  }
}
