import { Component, OnInit } from '@angular/core';
import {MatDialog, MatDialogConfig, MatDialogRef} from '@angular/material/dialog';

@Component({
  selector: 'app-trait-matrix-dialog',
  templateUrl: './trait-matrix-dialog.component.html',
  styleUrls: ['./trait-matrix-dialog.component.scss']
})
export class TraitMatrixDialogComponent {
  searchObject: any;
  showTraitLegend: boolean;

  constructor(public dialogRef:MatDialogRef<any>) { }

  cancel(){
    // this.searchObject.traitMatrix = [];
    this.dialogRef.close(true);
  }

  submit(){
    this.dialogRef.close();
  }

}
