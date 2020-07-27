import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-pfilter',
  templateUrl: './pfilter.component.html',
  styleUrls: ['./pfilter.component.scss', '../../../../../assets/base/bootstrap.css']
})
export class PfilterComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}

/*
export class PreciseFilterComponent implements OnInit {

  @Input()
  searchParams: SearchRequest;
  IMMIDIATE = "IMMEDIATE";
  AVAILABLE = "AVAIL";


  _genderMale: boolean;
  @Input()
  public get genderMale() : boolean {
    return this._genderMale;
  }

  public set genderMale(v : boolean) {
    this._genderMale = v;
    this.setGenderFlag(v, this.searchParams.searchGender,'MALE');
  }

  private _genderFemale : boolean;
  @Input()
  public get genderFemale() : boolean {
    return this._genderFemale;
  }
  public set genderFemale(v : boolean) {
    this._genderFemale = v;
    this.setGenderFlag(v, this.searchParams.searchGender,'FEMALE');
  }


  private _genderTrans : boolean;
  @Input()
  public get genderTrans() : boolean {
    return this._genderTrans;
  }
  public set genderTrans(v : boolean) {
    this._genderTrans = v;
    this.setGenderFlag(v, this.searchParams.searchGender,'TRANSGENDER');
  }

  constructor() {
  }
  ngOnInit() {

    this.updateDefaultSelections();
    this.updateFlags();
    this.updateGenders();

  }

  updateDefaultSelections(){
    if (!this.searchParams.prioritizeBy) {
      this.searchParams.prioritizeBy = 'PAST';
    }
    if (!this.searchParams.experienceLevel) {
      this.searchParams.experienceLevel = 'BOTH';
    }
    if (!this.searchParams.sortResultsBy) {
      this.searchParams.sortResultsBy = 'CREDENTIALS';
    }
  }

  //Update Gendet checkbox if any
  updateGenders(){
    if(this.searchParams && this.searchParams.searchGender && this.searchParams.searchGender.length > 0){
      this.searchParams.searchGender.forEach( val =>{
        if(val == 'MALE'){
          this.genderMale = true;
        }else if(val == 'FEMALE'){
          this.genderFemale = true;
        }else{
          this.genderTrans = true;
        }
      })

    }
  }

  //update flags on load
  updateFlags(){

    //set Fulltime flag
    if(this.searchParams && this.searchParams.availableFlags && this.searchParams.availableFlags.full){

      this.searchParams.availableFlags.full.forEach((val) =>{
        if(val== this.AVAILABLE){
          this.fultimeAvailable= true;
        }else if(val == this.IMMIDIATE){
          this.fultimeImmidiate = true;
        }
      });
    }

    //Set parttime flags
    if(this.searchParams && this.searchParams.availableFlags && this.searchParams.availableFlags.part){
      this.searchParams.availableFlags.part.forEach((val) =>{
        if(val== this.AVAILABLE){
          this.partTimeAvailable= true;
        }else if(val == this.IMMIDIATE){
          this.partTimeImmidiate = true;
        }
      });
    }

      //Set freelance flags
    if(this.searchParams && this.searchParams.availableFlags && this.searchParams.availableFlags.freelance){
      this.searchParams.availableFlags.freelance.forEach((val) =>{
        if(val== this.AVAILABLE){
          this.freelanceAvailable= true;
        }else if(val == this.IMMIDIATE){
          this.freelanceImmidiate = true;
        }
      });
    }
  }
  // fultimeImmidiate: boolean;
  private _fultimeImmidiate: boolean;
  @Input()
  public get fultimeImmidiate(): boolean {
    if (!this._fultimeImmidiate) {
      if (this.searchParams && this.searchParams.availableFlags && this.searchParams.availableFlags.full) {
        return this._fultimeImmidiate = this.searchParams.availableFlags.full.indexOf(this.IMMIDIATE) >= 0;
      } else {
        return this._fultimeImmidiate;
      }
    }
    return true;
  }
  public set fultimeImmidiate(v: boolean) {
    this._fultimeImmidiate = v;
    this.setAvailableFlag(
      {
        array: (this.searchParams.availableFlags.full) ? this.searchParams.availableFlags.full : this.searchParams.availableFlags.full = []
      },
      this._fultimeImmidiate,
      this.IMMIDIATE
    )
  }

  private _fultimeAvailable: boolean;

  @Input() public get fultimeAvailable(): boolean {
    if (!this._fultimeAvailable) {
      if (this.searchParams && this.searchParams.availableFlags && this.searchParams.availableFlags.full) {
        return this._fultimeAvailable = this.searchParams.availableFlags.full.indexOf(this.AVAILABLE) >= 0;
      } else {
        return this._fultimeAvailable;
      }
    }
    return true;
  }
  public set fultimeAvailable(v: boolean) {
    this._fultimeAvailable = v;
    this.setAvailableFlag(
      {
        array: (this.searchParams.availableFlags.full) ? this.searchParams.availableFlags.full : this.searchParams.availableFlags.full = []
      },
      this._fultimeAvailable,
      this.AVAILABLE
    )
  }

  private _partTimeImmidiate: boolean;
  public get partTimeImmidiate(): boolean {
    if (!this._partTimeImmidiate) {
      if (this.searchParams && this.searchParams.availableFlags && this.searchParams.availableFlags.part) {
        return this._partTimeImmidiate = this.searchParams.availableFlags.part.indexOf(this.IMMIDIATE) >= 0;
      } else {
        return this._partTimeImmidiate;
      }
    }
    return true;
  }
  public set partTimeImmidiate(v: boolean) {
    this._partTimeImmidiate = v;
    this.setAvailableFlag(
      {
        array: (this.searchParams.availableFlags.part) ? this.searchParams.availableFlags.part : this.searchParams.availableFlags.part = []
      },
      this._partTimeImmidiate,
      this.IMMIDIATE
    )
  }

  private _partTimeAvailable: boolean;
  @Input() public get partTimeAvailable(): boolean {
    if (!this._partTimeAvailable) {
      if (this.searchParams && this.searchParams.availableFlags && this.searchParams.availableFlags.part) {
        return this._partTimeAvailable = this.searchParams.availableFlags.part.indexOf(this.AVAILABLE) >= 0;
      } else {
        return this._partTimeAvailable;
      }
    }
    return true;
  }
  public set partTimeAvailable(v: boolean) {
    this._partTimeAvailable = v;
    this.setAvailableFlag(
      {
        array: (this.searchParams.availableFlags.part) ? this.searchParams.availableFlags.part : this.searchParams.availableFlags.part = []
      },
      this._partTimeAvailable,
      this.AVAILABLE
    )
  }

  private _freelanceImmidiate: boolean;
  public get freelanceImmidiate(): boolean {
    if (!this._freelanceImmidiate) {
      if (this.searchParams && this.searchParams.availableFlags && this.searchParams.availableFlags.freelance) {
        return this._freelanceImmidiate = this.searchParams.availableFlags.freelance.indexOf(this.IMMIDIATE) >= 0;
      } else {
        return this._freelanceImmidiate;
      }
    }
    return true;
  }
  public set freelanceImmidiate(v: boolean) {
    this._freelanceImmidiate = v;
    this.setAvailableFlag(
      {
        array: (this.searchParams.availableFlags.freelance) ? this.searchParams.availableFlags.freelance : this.searchParams.availableFlags.freelance = []
      },
      this._freelanceImmidiate,
      this.IMMIDIATE
    )
  }

  private _freelanceAvailable: boolean;

  public get freelanceAvailable(): boolean {
    if (!this._freelanceAvailable) {
      if (this.searchParams && this.searchParams.availableFlags && this.searchParams.availableFlags.freelance) {
        return this._freelanceAvailable = this.searchParams.availableFlags.freelance.indexOf(this.AVAILABLE) >= 0;
      } else {
        return this._freelanceAvailable;
      }
    }
    return true;
  }
  public set freelanceAvailable(v: boolean) {
    this._freelanceAvailable = v;
    this.setAvailableFlag(
      {
        array: (this.searchParams.availableFlags.freelance) ? this.searchParams.availableFlags.freelance : this.searchParams.availableFlags.freelance = []
      },
      this._freelanceAvailable,
      this.AVAILABLE
    )
  }

  searchGender() {
    if (this.genderMale == true) {
      this.searchParams.searchGender.push('MALE');
      // console.log(this.searchParams.searchGender);
    }
    if (this.genderFemale == true) {
      this.searchParams.searchGender.push('FEMALE');
      // console.log(this.searchParams.searchGender);
    }
    if (this.genderTrans == true) {
      this.searchParams.searchGender.push('TRANSGENDER');
      // console.log(this.searchParams.searchGender);
    }
    // console.log(this.searchParams.searchGender);
  }

  options = ['MALE', 'FEMALE', 'TRANSGENDER'];
  optionsMap = {
    MALE: false,
    FEMALE: false,
    TRANSGENDER: false,
  };

  optionsChecked = [];

  updateCheckedOptions(option, event) {
    this.optionsMap[option] = event;
    if (this.optionsMap.MALE && this.searchParams.searchGender.indexOf(!option)) {
      this.searchParams.searchGender = option;
    } else if (this.optionsMap.FEMALE && this.searchParams.searchGender.indexOf(!option)) {
      this.searchParams.searchGender = option;
    } else {
      this.searchParams.searchGender = option;
    }
    // console.log(this.searchParams.searchGender);
  }

  setAvailableFlag(target: any, flag: boolean, flagString: string) {
    if (flag) {
      if (!target.array){
        target.array = [];
      }
      let index = target.array.findIndex(res => res == flagString);
      if (-1 == index) {
        target.array.push(flagString)
      }
    } else {
      let index = target.array.findIndex(res => res == flagString);
      if (-1 < index) {
        target.array.splice(index, 1)
      }
    }
  }

  setGenderFlag(flag, array, value){
    if(!array){
      array = [];
    }
    if(flag){
      if(array.indexOf(value) == -1){
        array.push(value);
      }
    }else{
      var index = array.indexOf(value);
      if(  index != -1){
        array.splice(index, 1);
      }
    }
  }
} */
