import { Component, Input, OnInit } from '@angular/core';
declare var $:any;

import * as _ from 'underscore';
import {App} from "../../../../app.common";
import { AccountServices } from 'src/app/core/service/account.services';
import { TraitMatrixService } from 'src/app/core/service/trait-matrix/trait-matrix.service';
import {CdkDragDrop, moveItemInArray} from '@angular/cdk/drag-drop';




@Component({
  selector: 'app-trait-matrix',
  templateUrl: './trait-matrix.component.html',
  styleUrls: ['./trait-matrix.component.scss']
})
export class TraitMatrixComponent implements OnInit{

  public editable:any;
  public addDisabled:boolean;
  isShow:boolean=false;
  isTraitActive:boolean=false;
  isShowTitle:boolean=true;

  rawTraits : Array<any>;
  traits : Array<string>;
  selectedTraits : Array<string>;
  @Input() userProfile: any;
  @Input() showTraitLegend: boolean=true;
  constructor(private accountService : AccountServices ,private trait : TraitMatrixService) {
    this.accountService.listCredentials('TRAITS').subscribe(
      resp => {
        this.rawTraits = _.sortBy(resp.data, (cred: any) => cred.credentialName);
        this.traits = this.rawTraits.map(cred => cred.credentialName);
        this.selectedTraits = this.rawTraits.map(cred => cred.definition);
        // this.traits.forEach(name => {
        //   // this.selectedTraits=this.rawTraits.map(cred => cred.credentialName == name)
        //   // this.selectedTraits=this.rawTraits.filter()
        //     for(let i = 0 ; i <= this.rawTraits.length ; i++){
        //         let meaning:any;
        //         meaning = this.rawTraits.find(cred => cred.credentialName == name);
        //         this.selectedTraits.push(meaning);
        //         console.log("local meaning",meaning);
        //     }
        // });
        // console.log("total meaning",this.selectedTraits);
        let copy = this;
        setTimeout(function() {
          copy.updateSelectionUi();
        }, 100);
      },
      error => {
      }
    );
  }

  ngOnInit(){
    $(".info_tooltip").on('click',function(){
      console.log('info click');
    })
  }

  updateSelectionUi(){
    if(this.userProfile && this.userProfile.traitMatrix && this.userProfile.traitMatrix.length >0){
      this.userProfile.traitMatrix.forEach(trait => {
        $("#" + this.traits.indexOf((trait))).addClass("selectedTrait");
      });
    }
  }

  deleteArr(index, selectedTrait){
    this.userProfile.traitMatrix.splice(index,1);
    $("#" + this.traits.indexOf((selectedTrait))).removeClass("selectedTrait");
  }

  getChoosen(key){
    if(!this.userProfile || !this.userProfile.traitMatrix){
      return;
    }
    if(this.userProfile.traitMatrix.length<4){
       if(this.userProfile.traitMatrix.indexOf(key) == -1)
       {
         this.userProfile.traitMatrix.push(key);
         $("#" + this.traits.indexOf((key))).addClass("selectedTrait");
       }

    }
    if(this.userProfile.traitMatrix.length == 0){
      this.isShow = false;
      this.isShowTitle=true;
    }else if(this.userProfile.traitMatrix.length>0){
      this.isShowTitle=false;
      this.isShow=true;
    }
    else {
      this.isShowTitle=true;
    }
  }
  drop(event: CdkDragDrop<string[]>) {
    moveItemInArray(this.userProfile.traitMatrix, event.previousIndex, event.currentIndex);
  }
}
