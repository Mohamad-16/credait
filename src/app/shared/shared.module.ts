import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { FlexLayoutModule } from '@angular/flex-layout';
import { ProgressSpinnerComponent } from './components/progress-spinner/progress-spinner.component';
import { OnlyNumberDirective } from './directives/onlyNumbers/only-number.directive';
import { PrivacyComponent } from './components/privacy/privacy.component';
import { TermsAndConditionsComponent } from './components/terms-and-conditions/terms-and-conditions.component';
import { DatePickerComponent } from './components/date-picker/date-picker.component';
import { GoBackComponent } from './components/go-back/go-back.component';
import { ConfirmDialogComponent } from './components/confirm-dialog/confirm-dialog.component';
import { SuccessPopupComponent } from './components/success-popup/success-popup.component';
import { AngularMaterialModule } from '../material.module';
import { LoginComponent } from './components/login/login.component';
import { MoreComponent, FillingInstructions } from './components/more/more.component';
import { AlertPopupComponent } from './components/alert-popup/alert-popup.component';
import { NorefundCheckboxComponent } from './components/norefund-checkbox/norefund-checkbox.component';
import { CheckoutAddressComponent } from './components/checkout-address/checkout-address.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { NgxMatIntlTelInputModule } from 'ngx-mat-intl-tel-input';
import { IntlTelInputNgModule } from 'intl-tel-input-ng'
import { AutocompleteComponent } from './components/autocomplete/autocomplete.component';
import { PlaceAutocompleteDirective } from './directives/place-autocomplete.directive'

@NgModule({
  declarations: [
    LoginComponent, NorefundCheckboxComponent, CheckoutAddressComponent,
    MoreComponent,
    FillingInstructions,
    ProgressSpinnerComponent,
    OnlyNumberDirective,
    PrivacyComponent,
    TermsAndConditionsComponent,
    DatePickerComponent,
    ConfirmDialogComponent,
    SuccessPopupComponent,
    GoBackComponent,
    AlertPopupComponent,
    AutocompleteComponent,
    PlaceAutocompleteDirective],
  exports: [
    LoginComponent,
    MoreComponent,
    FillingInstructions,
    ProgressSpinnerComponent,
    OnlyNumberDirective,
    PrivacyComponent,
    TermsAndConditionsComponent,
    DatePickerComponent,
    ConfirmDialogComponent,
    SuccessPopupComponent, AlertPopupComponent, FormsModule,
    AutocompleteComponent,
    PlaceAutocompleteDirective,
    GoBackComponent],
  imports: [
    CommonModule,
    AngularMaterialModule,
    FontAwesomeModule,
    FlexLayoutModule,
    FormsModule, ReactiveFormsModule,
    // NgxMatIntlTelInputModule
    IntlTelInputNgModule.forRoot()
  ]
})
export class SharedModule { }
