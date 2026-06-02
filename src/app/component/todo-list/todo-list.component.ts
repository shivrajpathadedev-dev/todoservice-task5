import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Itodo } from 'src/app/model/todo';
import { TodoserviceService } from 'src/app/service/todoservice.service';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackbarService } from 'src/app/service/snackbar.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
  todoArr:Array<Itodo>=[]
  constructor(
    private _todoservice:TodoserviceService,
    private _matDialog:MatDialog,
    private _snacbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this._todoservice.fetchTodo()
    .subscribe({
      next:data=>{
        this.todoArr=data
      },
      error:err=>{
        console.log(err);
        
      }
    })
  }

  trackByfun(index:number,item:Itodo){
    return item.Todoid
  }
  onRemove(todo:string){
    let matconfig=new MatDialogConfig()
    matconfig.width="400px",
    matconfig.disableClose=true,
    matconfig.data=`The todo  is removed successfully!!!`
    let newconfig=this._matDialog.open(GetConfirmComponent,matconfig)
    newconfig.afterClosed()
    .subscribe(res=>{
      if(res){
        this._todoservice.removetodo(todo)
        .subscribe({
          next:data=>{
            this._snacbar.opensnackbar(data.msg)
          },
          error:err=>{
          this._snacbar.opensnackbar(err)
          }
        })
      }
    })
  }

  OnEditTodo(editTodo:Itodo){
    this._todoservice.editTodosub$.next(editTodo)
  }

}
