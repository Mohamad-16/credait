import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { AngularMaterialModule } from './material.module';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ContentLayoutComponent } from './layout/content-layout/content-layout.component';
import { RegisterLayoutComponent } from './layout/register-layout/register-layout.component';
import { SharedModule } from './shared/shared.module';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { TokenInterceptor } from './core/interceptor/token.interceptor';
import { FooterComponent } from './layout/footer/footer.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ToolbarComponent } from './layout/toolbar/toolbar.component';
import { FlexLayoutModule } from '@angular/flex-layout';
import { ProfilePageMainComponent } from './layout/profile-page-main/profile-page-main.component';
import { observableServices } from './data/service/observables.services';
import { ProfilePurchaseComponent } from './modules/registerlogin/components/profile-purchace/profile-purchace.component';
import { PurchaseTokenComponent } from './modules/registerlogin/components/purchase-token/purchase-token.component';
import { PaymentComponent } from './modules/home/page/payment/payment.component';
import { ApplicationCommonModule } from './modules/application-common/application-common.module';
import { ProfilecreationCallbackComponent } from './modules/registerlogin/components/profilecreation-callback/profilecreation-callback.component';
// import { BackButtonDisableModule } from 'angular-disable-browser-back-button';

@NgModule({
  declarations: [
    AppComponent,
    ContentLayoutComponent,
    RegisterLayoutComponent,
    FooterComponent,
    ToolbarComponent,
    ProfilePageMainComponent,
    ProfilePurchaseComponent,
    PurchaseTokenComponent,
    ProfilecreationCallbackComponent,
    PaymentComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    AppRoutingModule,
    SharedModule,
    BrowserAnimationsModule,
    AngularMaterialModule,
    FontAwesomeModule,
    FlexLayoutModule,
    ApplicationCommonModule
  ],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: TokenInterceptor,
    multi: true
  }, observableServices],
  bootstrap: [AppComponent]
})
export class AppModule { }
