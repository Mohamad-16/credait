import { Component, OnInit } from '@angular/core';
import { faFacebookSquare, faTwitterSquare, faYoutubeSquare } from '@fortawesome/free-brands-svg-icons'


@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {
  fbicon = faFacebookSquare;
  twiticon = faTwitterSquare;
  yticon = faYoutubeSquare;

  constructor() { }

  ngOnInit(): void {
  }

}
