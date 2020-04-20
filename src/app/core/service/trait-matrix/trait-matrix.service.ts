import { Injectable } from '@angular/core';
import {Http, Response, Headers, RequestOptions} from "@angular/http";
import {Observable} from 'rxjs/Rx';


@Injectable()
export class TraitMatrixService {

  constructor(private http:Http){
  }
  url = './app/data/traitMatrix.json';

  getList(){
    return this.http.get(this.url).map((resp:Response) => resp.json());
  }

  // deleteList(id:number){
  //   return this.http.delete(this.url+'/'+id);

  // }
}
