import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todo } from './todo.model';
import { TodoService } from './todo.service';

@Component({
    selector: 'app-root',
    imports: [CommonModule, FormsModule], 
    templateUrl: './app.html',
    styleUrls: ['./app.css'],
})
export class App {
    newTodoText = '';
    filter: 'all' | 'active' | 'completed' = 'all';

    constructor(public todoService: TodoService) {}

    get filteredTodos(): Todo[] {
        if (this.filter === 'active') {
            return this.todoService.getTodos().filter(t => !t.completed);
        }
        if (this.filter === 'completed') {
            return this.todoService.getTodos().filter(t => t.completed);
        }
        return this.todoService.getTodos();
    }

    addTodo(): void {
        this.todoService.add(this.newTodoText);
        this.newTodoText = '';
    }

    setFilter(f: 'all' | 'active' | 'completed'): void {
        this.filter = f;
    }
}