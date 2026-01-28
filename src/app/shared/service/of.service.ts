import { Injectable } from '@angular/core';
import { filter, map, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OfService {

  constructor() {}
  ofCity$:Observable<string[]> = of(['Mumbai','Delhi','Parbhani','Indore','Nagpur'])
      ofCityName$:Observable<string[]> = this.ofCity$
      .pipe(
        map(res=>res)
      )

  of$:Observable<number> = of(1,2,3,4,5,6,7,8,9,10);
  ofEven$:Observable<number> = this.of$
  .pipe(
    filter(res=> res%2===0)
  )

  ofOdd$:Observable<number> = this.of$
  .pipe(
    filter(res=>res%2 !==0)
  )

  off$:Observable<number>=of(1,2,3,4,5,6,7,8,12,16,20,23);
  divithreanFour$:Observable<number> = this.off$
     .pipe(
      filter(res=>res%2===0 && res%4===0)
     )

multiPlyBy2$:Observable<number> = of(1,2,3,4,5,)
 .pipe(
  map(res=> res *2)
 )


ofSkill$:Observable<string[]>=of(['css','html','js','rxjs','angular'])
  .pipe(
    map(res=>res.map(ress=>`my favourite skill is ${ress}`))
  )

  ofUpperCase$:Observable<string[]> = of(['css','html','js','rxjs','angular'])
    .pipe(
      map(res=>res.map(ress=>ress.toUpperCase()))
    )

  ofGame$:Observable<string[]> = of(['cricket','chess','badminton','hockey','tennis'])
      .pipe(
        map(res=>res.map(res=>`Game Name is ${res}`))
      )


  
}

