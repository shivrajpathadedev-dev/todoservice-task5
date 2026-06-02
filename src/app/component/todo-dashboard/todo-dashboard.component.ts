import { Component, Input, OnInit } from '@angular/core';
import { Itodo } from 'src/app/model/todo';
import { TodoserviceService } from 'src/app/service/todoservice.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
@Input() todoArr!:Itodo[];

  constructor() { }

  ngOnInit(): void {
  }
}
