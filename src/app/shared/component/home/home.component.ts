import { Component, OnDestroy, OnInit } from '@angular/core';
import { OfService } from '../../service/of.service';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit,OnDestroy {
EvenArr:Array<number>=[]
oddArr:Array<number>=[]
divisibileBy2and4 :Array<number>=[]
mulriplyArr:Array<number>=[]
  constructor(private _ofService:OfService) { }

setInterval!:Subscription

  ngOnInit(): void {

this.setInterval = interval(1000)
.subscribe((num:number)=>{
  console.log(num)
})


    this._ofService.ofEven$.subscribe(res => {
      console.log(res)
      return this.EvenArr.push(res)
    })
     
    
    this._ofService.ofOdd$.subscribe(res=>this.oddArr.push(res))

    this._ofService.divithreanFour$.subscribe(res=>this.divisibileBy2and4.push(res))
  
   this._ofService.multiPlyBy2$.subscribe(res=>this.mulriplyArr.push(res))
  }

ngOnDestroy(): void {
  this.setInterval.unsubscribe()
}


}
