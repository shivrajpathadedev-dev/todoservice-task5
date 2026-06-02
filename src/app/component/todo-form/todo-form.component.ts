import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Itodo } from 'src/app/model/todo';
import { SnackbarService } from 'src/app/service/snackbar.service';
import { TodoserviceService } from 'src/app/service/todoservice.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
isInEditMode:boolean=false
editTodo!:Itodo
@ViewChild('todoform')  todoform!:NgForm
   constructor(
    private _snackbar:SnackbarService,
    private _toodService:TodoserviceService
  ) { }

  ngOnInit(): void {
    this.oneditTodo()
  }

  OnSubmit(){
    if(this.todoform.valid){
      let Add_todo={
        ...this.todoform.value,
        Todoid:Date.now().toString()
      }
      this._toodService.createTodo(Add_todo)
      .subscribe({
        next:data=>{
          this.todoform.reset()
            this._snackbar.opensnackbar(`The todo ${Add_todo.TodoItem} is Added succefully!!!`)
        },
        error:err=>{
          console.log(err);
          
        }
      })

    }
  }
  oneditTodo(){
    this._toodService.editTodosub$.subscribe({
      next:data=>{
        this.editTodo=data
        this.isInEditMode=true
        this.todoform.form.patchValue(data)
      }
    })
  }

  OnUpdateTodo(){
    if(this.todoform.valid){
      let Upd_obj={
        ...this.todoform.value,
         Todoid:this.editTodo.Todoid
      }
      this._toodService.updateTodo(Upd_obj)
      .subscribe({
        next:data=>{
          this._snackbar.opensnackbar(data.msg)
          this.isInEditMode=false
        },
        error:err=>{
          this._snackbar.opensnackbar(err)
        }
      })
    }
  }
}
