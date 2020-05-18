import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss']
})
export class ToolbarComponent implements OnInit {
  @Input() isShowLogin: boolean;
  @Input() otpCheck: boolean;

  constructor() { }

  ngOnInit(): void {
  }

}
