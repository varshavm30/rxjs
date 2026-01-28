import { Component, OnInit } from '@angular/core';
import { OfService } from '../../service/of.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements OnInit {
skillArr:Array<string>=[]
upperCaseArr:Array<string>=[]
gameArr:Array<string>=[]

cityarr:Array<string>=[]
  constructor(private _ofService:OfService) { }

  ngOnInit(): void {
     this._ofService.ofSkill$.subscribe(res=>this.skillArr=res)

    this._ofService.ofUpperCase$.subscribe(res=>this.upperCaseArr=res)

    this._ofService.ofGame$.subscribe(res=>this.gameArr=res)

    this._ofService.ofCityName$.subscribe(res=>this.cityarr.push(...res))
  }


}
