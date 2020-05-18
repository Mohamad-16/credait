import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn:'root'
})
export class TraitMatrixService {

  constructor(private http:HttpClient){
  }
  url = '../../../data/traitMatrix.json';

  getList(){
    return this.http.get(this.url)
  }

  // deleteList(id:number){
  //   return this.http.delete(this.url+'/'+id);

  // }
}
