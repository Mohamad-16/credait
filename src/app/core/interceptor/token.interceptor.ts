import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { App } from '../../app.common';

@Injectable()
export class TokenInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = App.authToken;
    if(token){
      req = req.clone({
        setHeaders:{
          Authorization:App.authToken,
        }
      })
    }else{
      req = req.clone({
        setHeaders:{
          // Authorization:App.authToken,
        }
      })
    }
    return next.handle(req);
  }
}
