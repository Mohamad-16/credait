import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-register-layout',
  templateUrl: './register-layout.component.html',
  styleUrls: ['./register-layout.component.scss']
})
export class RegisterLayoutComponent implements OnInit {
  isChecked: boolean = true;
  isCheck: boolean = true;
  constructor() { }

  ngOnInit(): void {
  }

}
