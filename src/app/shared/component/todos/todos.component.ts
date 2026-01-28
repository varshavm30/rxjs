import { Component, OnInit } from '@angular/core';
import { TodosService } from '../../service/todos.service';
import { Itodos } from '../../model/todos';

@Component({
  selector: 'app-todos',
  templateUrl: './todos.component.html',
  styleUrls: ['./todos.component.scss']
})
export class TodosComponent implements OnInit {
todoArr:Itodos[] = []
completedTodoarr:Itodos[]=[]
pendingArr:Itodos []=[]
  constructor(private _todoService : TodosService) { }

  ngOnInit(): void {
    this._todoService.getTodo$().subscribe(res=>{
      this.todoArr = res
    })

    this._todoService.getCompltedTodo$.subscribe(res=>{
      this.completedTodoarr = res
    })

    
    this._todoService.getPending$.subscribe(res=>{
      this.pendingArr = res
    })
  }

  trackById(index:number,id:Itodos){
    return id
  }
}
