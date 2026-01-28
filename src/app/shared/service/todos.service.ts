import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Itodos } from '../model/todos';

@Injectable({
  providedIn: 'root'
})
export class TodosService {
Base_Url:string = environment.BASE_URL
todoUrl:string =`${this.Base_Url}/todos`
  constructor(private _httpService:HttpClient) { }

getTodo$() :Observable<Itodos[]>{
  return this._httpService.get<Itodos[]>(this.todoUrl)
}

getCompltedTodo$:Observable<Itodos[]>=this.getTodo$().pipe(
  map(todo=>todo.filter(todo=>todo.completed))
)

getPending$:Observable<Itodos[]>=this.getTodo$().pipe(
  map(todo=>todo.filter(todo=>!todo.completed))
)
}
