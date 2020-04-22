import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToolbarComponent } from './toolbar/toolbar.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { FooterComponent } from './footer/footer.component';
import { FlexLayoutModule } from '@angular/flex-layout';
import { LoginComponent } from './login/login.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { ProgressSpinnerComponent } from './progress-spinner/progress-spinner.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { OnlyNumberDirective } from './directives/onlyNumbers/only-number.directive';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { PrivacyComponent } from './privacy/privacy.component';
import { TermsAndConditionsComponent } from './terms-and-conditions/terms-and-conditions.component';
import { DatePickerComponent } from './date-picker/date-picker.component';
import { MatSelectModule } from '@angular/material/select';
import { GoBackComponent } from './go-back/go-back.component';
import { MoreComponent, FillingInstructions } from './more/more.component';
import { ConfirmDialogComponent } from './confirm-dialog/confirm-dialog.component';
import {MatMenuModule} from '@angular/material/menu';
import {MatIconModule} from '@angular/material/icon';
import { PastCredentialComponent, IndustryDialog, NewFieldAddDialog } from './past-credential/past-credential.component';
import { FutureCredentialComponent, NewFieldAddDialogFuture, FutureIndustryDialog } from './future-credential/future-credential.component';
import { DreamCredentialComponent, DreamSubject, NewFieldAddDialogDream } from './dream-credential/dream-credential.component';
import { TraitMatrixComponent } from './trait-matrix/trait-matrix.component';
import { SuccessPopupComponent } from './success-popup/success-popup.component';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatTooltipModule} from '@angular/material/tooltip';
import { AvailableFlagComponent } from './available-flag/available-flag.component';
import { MatRadioModule } from '@angular/material/radio';
import { GooglePlaceModule } from "ngx-google-places-autocomplete";
import {MatChipsModule} from '@angular/material/chips';
import {DragDropModule} from '@angular/cdk/drag-drop';

@NgModule({
  declarations: [FooterComponent,
    ToolbarComponent,
    LoginComponent,
    ProgressSpinnerComponent,
    OnlyNumberDirective,
    PrivacyComponent,
    TermsAndConditionsComponent,
    DatePickerComponent,
    MoreComponent,
    FillingInstructions,
    ConfirmDialogComponent,
    AvailableFlagComponent,
    PastCredentialComponent,
    FutureCredentialComponent,
    DreamCredentialComponent,
    TraitMatrixComponent,
    SuccessPopupComponent,
    IndustryDialog,
    NewFieldAddDialog,
    NewFieldAddDialogFuture,
    FutureIndustryDialog,
    DreamSubject,
    NewFieldAddDialogDream,
    GoBackComponent],
  exports: [FooterComponent,
    ToolbarComponent,
    LoginComponent,
    ProgressSpinnerComponent,
    OnlyNumberDirective,
    PrivacyComponent,
    TermsAndConditionsComponent,
    DatePickerComponent,
    MoreComponent,
    ConfirmDialogComponent,
    FillingInstructions,
    AvailableFlagComponent,
    PastCredentialComponent,
    FutureCredentialComponent,
    DreamCredentialComponent,
    TraitMatrixComponent,
    SuccessPopupComponent,
    IndustryDialog,
    NewFieldAddDialog,
    DreamSubject,
    NewFieldAddDialogDream,
    GoBackComponent,
    DragDropModule],
  imports: [
    CommonModule,
    MatToolbarModule,
    FontAwesomeModule,
    FlexLayoutModule,
    MatDialogModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    FormsModule,
    MatSelectModule,
    MatMenuModule,
    MatIconModule,
    MatCheckboxModule,
    MatRadioModule,
    MatTooltipModule,
    GooglePlaceModule,
    MatChipsModule,
    DragDropModule
  ]
})
export class SharedModule { }
