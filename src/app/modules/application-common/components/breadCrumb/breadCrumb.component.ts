/**
 * Created by saravanan on 15/12/16.
 */
import {Component, OnInit} from '@angular/core';
import { Router } from '@angular/router'
//import {UIRouter,Transition} from "ui-router-ng2";
//in 14 <a [uiSref]="bread.route">{{bread.name }}</a>

declare var $:any;
@Component({
    selector: 'bread-crumb',
    template: `
<div class="breadCrumb">
<div>
        <div *ngFor="let bread of breadcrumb">
        <a (click)="navigate(bread.name)" >{{bread.name }}</a>
        <span>/</span>
        </div>
</div>
</div>
`

})
export class BreadCrumbComponent{
    breadcrumb:Array<any>;
    // uiSrefArr:any;
    constructor(
        private router:Router
        //private uiRouter: UIRouter,
        //private transition: Transition
        ){
        //this.breadcrumb = uiRouter.stateService.params['breadCrumb'];
        // this.uiSrefArr = uiRouter.stateService.params['route'];
        // uiRouter.transitionService.onSuccess({ to: 'layout.*' }, (transition: Transition) => {
        //     var uiroute = transition.router.stateService;
        //     this.breadcrumb = uiroute['router']['globals']['params']['breadCrumb'];
        // });
    }

    navigate(routeName){
      console.log('routeName',routeName);
      this.router.navigate([''])
    }
}
