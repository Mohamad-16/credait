import {Component, ViewContainerRef} from '@angular/core';
import { PlatformLocation } from '@angular/common'
// import {MdDialog, MdDialogConfig, MdDialogRef} from "@angular/material";
import { MatDialog } from '@angular/material/dialog';

declare var $ : any;

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.scss']
})

export class LandingPageComponent{

    languages=['Spanish','Portuguese','Mandarin','Russian','German','French','Italian',
    'Arabic','Japanees','Wu','Malai/Indonesian','Korean',
    'Urudu','Turkish','Yue','Thai'];

    languageHint=[
        "People who want a dream career",
        "People with passion looking for others like them",
        "People looking for career driven & skilled people",
        "People who want to empower other people's dreams",
        "People who want to help underprivileged people find work",
    ];

    constructor(public dialog:MatDialog,
                public vcr:ViewContainerRef, private location: PlatformLocation) {
    }


    onStateChange(event) {
        this.ytEvent = event.data;
    }
    savePlayer(player) {
        this.player = player;
    }

    id = 'fWHMuRvbPGY';
    private player;
    private ytEvent;

    faqLink(){
        var win = window.open('https://www.credait.com/faq/', '_blank');
        win.focus();
    }

}
