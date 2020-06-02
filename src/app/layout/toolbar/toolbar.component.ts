import { Component, OnInit, Input } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss']
})
export class ToolbarComponent implements OnInit {
  @Input() isShowLogin: boolean;
  @Input() otpCheck: boolean;
  isShowAlert;
  constructor(private router:Router,) { 
    this.router.events.subscribe((val) => {
      // see also 
      if(val instanceof NavigationEnd){
        if(val.url === '/search/result'){
           this.isShowAlert = true;
        }
        else{
          this.isShowAlert = false;
        }
      }
  });
  }

  ngOnInit(): void {
  }

}
