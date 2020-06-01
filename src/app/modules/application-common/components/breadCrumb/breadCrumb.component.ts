/**
 * Created by saravanan on 15/12/16.
 */
import {Component, OnInit} from '@angular/core';
import { filter, distinctUntilChanged } from 'rxjs/operators';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';

//import {UIRouter,Transition} from "ui-router-ng2";
//in 14 <a [uiSref]="bread.route">{{bread.name }}</a>

declare var $:any;

export interface IBreadCrumb {
    label: string;
    url: string;
}
@Component({
    selector: 'bread-crumb',
    template: `
<div class="breadCrumb">
<div>
        <div *ngFor="let bread of breadcrumbs">
        <a  >{{bread.label }}</a>
        </div>
</div>
</div>
`

})
export class BreadCrumbComponent{
    public breadcrumbs: IBreadCrumb[]
    // uiSrefArr:any;
    constructor(
        private router: Router,
        private activatedRoute: ActivatedRoute,
        ){
          console.log(this.activatedRoute)
            this.breadcrumbs = this.buildBreadCrumb(this.activatedRoute.root);
    }

    ngOnInit() {
        this.router.events.pipe(
          filter((event) => event instanceof NavigationEnd),
          distinctUntilChanged(),
        ).subscribe(() => {
          this.breadcrumbs = this.buildBreadCrumb(this.activatedRoute.root);
          console.log(this.activatedRoute.root)
        })
    }

    buildBreadCrumb(route: ActivatedRoute, url: string = '', breadcrumbs: IBreadCrumb[] = []): IBreadCrumb[] {
        //If no routeConfig is avalailable we are on the root path
        let label = route.routeConfig && route.routeConfig.data ? route.routeConfig.data.breadcrumb : '';
        let isClickable = route.routeConfig && route.routeConfig.data && route.routeConfig.data.isClickable;
        let path = route.routeConfig && route.routeConfig.data ? route.routeConfig.path : '';
      
        // If the route is dynamic route such as ':id', remove it
        const lastRoutePart = path.split('/').pop();
        const isDynamicRoute = lastRoutePart.startsWith(':');
        if(isDynamicRoute && !!route.snapshot) {
          const paramName = lastRoutePart.split(':')[1];
          path = path.replace(lastRoutePart, route.snapshot.params[paramName]);
          label = route.snapshot.params[paramName];
        }
      
        //In the routeConfig the complete path is not available,
        //so we rebuild it each time
        const nextUrl = path ? `${url}/${path}` : url;
      
        const breadcrumb: IBreadCrumb = {
            label: label,
            url: nextUrl,
        };
        // Only adding route with non-empty label
        const newBreadcrumbs = breadcrumb.label ? [ ...breadcrumbs, breadcrumb ] : [ ...breadcrumbs];
        if (route.firstChild) {
            //If we are not on our current path yet,
            //there will be more children to look after, to build our breadcumb
            return this.buildBreadCrumb(route.firstChild, nextUrl, newBreadcrumbs);
        }
        return newBreadcrumbs;
      }
}
