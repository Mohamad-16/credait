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
    GoBackComponent],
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
    MatIconModule
  ]
})
export class SharedModule { }
