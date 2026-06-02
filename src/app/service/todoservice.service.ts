import { Injectable } from '@angular/core';
import { Itodo } from '../model/todo';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoserviceService {
  editTodosub$:Subject<Itodo>=new Subject()
TodoArr:Array<Itodo>=[
  {
    TodoItem:'Angular',
    Todoid:'12'
  },
  {
    TodoItem:'Node.js',
    Todoid:'125'
  },
  {
    TodoItem:'Javascript',
    Todoid:'129'
  }
]
  constructor(

  ) { }

  fetchTodo():Observable<Itodo[]>{
    return of(this.TodoArr)
  }

  createTodo(todo:Itodo){
      this.TodoArr.push(todo)
      let res={
        msg:`new todo item ${todo.TodoItem} is added successfully!!!`,
         data:todo
      }
      return of(res)
  }
  removetodo(remove:string){
    let get_Index=this.TodoArr.findIndex(t=>t.Todoid===remove)
    let remoevtood=this.TodoArr.splice(get_Index,1)
    return of({
      msg:`The todo item ${remoevtood[0].TodoItem} is removed successfully!!!`,
      data:remove[0]
    })
  }

  updateTodo(todo:Itodo){
    let get_index=this.TodoArr.findIndex(t=>t.Todoid===todo.Todoid)
    this.TodoArr[get_index]=todo

    return of({
      msg:`The todo ${todo.TodoItem} is updated successfully!!!`,
      data:todo
    })
  }
}
