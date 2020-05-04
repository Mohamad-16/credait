import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';


Injectable({
    providedIn:'root'
})

declare var $: any;
import * as _ from 'underscore';

export class observableServices {
    private subject = new Subject<any>();



    setCount(unReadCount: any) {
        this.subject.next(unReadCount);
    }
    getCount(): Observable<any> {
        return this.subject.asObservable();
    }

}