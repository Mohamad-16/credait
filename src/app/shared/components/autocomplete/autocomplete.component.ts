import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { AccountServices } from 'src/app/data/service/account.services';

@Component({
  selector: 'app-autocomplete',
  templateUrl: './autocomplete.component.html',
  styleUrls: ['./autocomplete.component.scss']
})
export class AutocompleteComponent implements OnInit {


  selectedCountry = new FormControl();
  placeList:Array<any>=[];
  public placeModel:any;
  public selectedPlace = '';

  @Input() selectedValue='';
  @Input() placeholder='';
  @Output() onSelectPlace = new EventEmitter();


  constructor(private accountService : AccountServices,private cg:ChangeDetectorRef) {

  }

  ngOnInit(): void {
    if(this.selectedValue){
      let selectedArr= this.selectedValue.split(',');
      let selectedObj = {
        city:selectedArr[0],
        state:selectedArr[1],
        country:selectedArr[2],
      };
      this.placeModel = selectedObj;
    }
    this.selectedCountry.valueChanges
    .pipe(debounceTime(300), distinctUntilChanged())
    .subscribe(data => {
      if(data == ''){
        this.onSelectPlace.emit('');
      }else{
        if (typeof (data) == 'string') {
          this.getCountryData(data)
        }
      }
    });
  }

  getCountryData(data){
    let url = `/superservice/suggest_places?q=${data}`;
    this.placeList = [];
    this.accountService.getPlace(url).subscribe(
      (resp:any) =>{
        let refPlaceList = resp.data;
        if(refPlaceList && refPlaceList.length > 0){
          refPlaceList.forEach(item =>{
            if(item.city && item.state && item.country){
              this.placeList.push(item);
            }
          })
          this.cg.detectChanges();
        }else{
          this.placeList = refPlaceList;
          this.cg.detectChanges();
        }
      }
    )
  }

  displayFn(data: any) {
   return data ? `${data.city}, ${data.state}, ${data.country}` : '';
  }

  optionSelected(e){
    let data = e.option.value;
    this.selectedPlace = `${data.city}, ${data.state}, ${data.country}`
    this.onSelectPlace.emit(this.selectedPlace);
  }

  onBlur(){
    this.onSelectPlace.emit(this.selectedPlace);
  }


}
