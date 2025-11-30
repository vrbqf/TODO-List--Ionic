import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { TodoService } from '../services/todo.service';
import { Todo } from '../models/todo.model';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,        // <-- označuje, že je standalone komponenta
  imports: [               // <-- TADY jsou imports
    IonicModule,
    FormsModule,
    CommonModule
  ]
})
export class Tab1Page {
  private todoService = inject(TodoService);

  todos: Todo[] = [];
  newTodo = '';

  ngOnInit() {
    this.todos = this.todoService.getTodos();
  }

  addTodo() {
    if (!this.newTodo.trim()) return;
    this.todoService.addTodo(this.newTodo);
    this.newTodo = '';
    this.todos = this.todoService.getTodos();
  }

  removeTodo(id: number) {
    this.todoService.removeTodo(id);
    this.todos = this.todoService.getTodos();
  }

  toggleTodo(id: number) {
    this.todoService.toggleTodo(id);
    this.todos = this.todoService.getTodos();
  }
}
