import { Component, OnInit, Output, EventEmitter, Input } from '@angular/core';
import * as moment from 'moment';

@Component({
  selector: 'app-date-picker',
  templateUrl: './date-picker.component.html',
  styleUrls: ['./date-picker.component.scss']
})
export class DatePickerComponent implements OnInit {
  rawMonths: Array<string> = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

  months: Array<string> ;
  days: Array<number> = [];
  years: Array<number> = [];

  isInProcess : boolean;

  private _selectedMonth : string;
  public get selectedMonth() : string {
    return this._selectedMonth;
  }
  @Input()
  public set selectedMonth(v : string) {
    this._selectedMonth = v;
    if(!this.isInProcess)
      this.updateDays();
  }
  
  private _selectedDay : number;
  public get selectedDay() : number {
    return this._selectedDay;
  }
  @Input()
  public set selectedDay(v : number) {
    this._selectedDay = v;
    if(!this.isInProcess){
      this.checkIsSelected();
    }
  }
  
  private _selectedYear : number;
  public get selectedYear() : number {
    return this._selectedYear;
  }
  @Input()
  public set selectedYear(v : number) {
    this._selectedYear = v;
    if(!this.isInProcess){
      this.updateMonths();
      // this.updateDays();
    }
  }
  
  private _selectedDate : string;
  public get selectedDate() : string {
    return this._selectedDate;
  }
  @Input()
  public set selectedDate(v : string) {
    this._selectedDate = v;
  }
  
  private _setDate : string;
  public get setDate() : string {
    return this._setDate;
  }
  @Input()
  public set setDate(v : string) {
    if(v){
      this.isInProcess = true;
      this._setDate = v;
      this.setDateView();
    }
  }
  
  @Output()
  select = new EventEmitter<string>();

  sourceDate: Date;
  
  constructor() {
    let currentDate = new Date();
    let currentYear = currentDate.getFullYear();
    for (let i = currentYear-18; i >= (currentYear-100); i--) {
      this.years.push(i);
    }
    this.papulateDays(31);
    this.months =  JSON.parse(JSON.stringify(this.rawMonths));
  }
  ngOnInit() {
    this.sourceDate = new Date();
    // this.sourceDate.get
  }

  getNumberOfDays(month: number, year: number ): number{

    if(-1 < month){
      if(0 < year){
        return new Date(year, month, 0).getDate();
      }
    }
    return -1;
  }

  setDateView(){
    if(moment(this.setDate).isValid()){
      this.selectedYear = moment(this.setDate).year();
      this.selectedMonth = this.months[moment(this.setDate).month()];
      this.selectedDay = moment(this.setDate).date();
      this.updateMonths(true);

    }
  }

  updateDays(isFromSet = false){
    let daysInMonth: number;
   // if(this.selectedMonth){
      if(0 < this.selectedYear){
        daysInMonth = this.getNumberOfDays( this.months.indexOf(this.selectedMonth)+1, this.selectedYear);
      }else{
        daysInMonth = this.getNumberOfDays(this.months.indexOf(this.selectedMonth)+1, this.sourceDate.getFullYear());
  //    }
    }
    this.papulateDays(daysInMonth);
    if(daysInMonth < this. selectedDay) // to set nearest day compared with previously selected.
      this.selectedDay = daysInMonth;
    
    if(!isFromSet)
      this.checkIsSelected();
    else
      this.isInProcess = false;
  }

  updateMonths(isFromSet = false){
    let currentDate = new Date();
    if((currentDate.getFullYear() - 18) == this.selectedYear){
      let currentMonthIndex = currentDate.getMonth();
      if(this.selectedMonth && this.months.indexOf(this.selectedMonth) >= currentMonthIndex){
        this.selectedMonth = this.months[currentMonthIndex];
        this.papulateDays(currentDate.getDate());
        if(this.selectedDay  && (this.selectedDay >= currentDate.getDate()) )
          this.selectedDay = currentDate.getDate();
      }
      this.months = this.rawMonths.filter( (value, index) =>{
        if(index <= currentMonthIndex){
          return true;
        }else{
          return false;
        }
      });

      if(!isFromSet)
        this.checkIsSelected();
      else
        this.isInProcess = false;
      
    }else{
      this.months = this.rawMonths.filter( value => true );
      this.updateDays(isFromSet);
    }
  }

  papulateDays(noOfDays: number){
    let newDays = new Array<number>();
    for (let i = 1; i <= noOfDays; i++) {
      newDays.push(i);
    }
    this.days = newDays;
  }

  checkIsSelected(){
    if( (0 < this.selectedDay) && (this.selectedMonth) && (0 < this.selectedYear) ){
      if(moment(this.selectedYear+'/'+(this.months.indexOf(this.selectedMonth)+1)+'/'+ this.selectedDay,'YYYY/M/D').isValid()){
        this.selectedDate = moment(this.selectedYear+'/'+(this.months.indexOf(this.selectedMonth)+1)+'/'+ this.selectedDay,'YYYY/M/D').format('YYYY-MM-DDT00:00:00.000z');
        this.select.emit(this.selectedDate);
      }else{

      }
    }
  }

}
