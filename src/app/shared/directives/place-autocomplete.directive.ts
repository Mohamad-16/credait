import { Directive, ElementRef, HostListener } from '@angular/core';
import { NgControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Directive({
  selector: '[PlaceAutocomplete]'
}) 
export class PlaceAutocompleteDirective {

  //TODO in feature

  private searchText = '';

  constructor(private el: ElementRef,private ctrl:NgControl) { } 

  ngOnInit(){
    this.ctrl.valueChanges
    .pipe(debounceTime(300), distinctUntilChanged())
    .subscribe(data => {
      if(data == ''){
        // this.onSelectPlace.emit('');
      }else{
        if (typeof (data) == 'string') {
          console.log('data',data);
          
          // this.getCountryData(data)
        }
      }
    });
  }
}
