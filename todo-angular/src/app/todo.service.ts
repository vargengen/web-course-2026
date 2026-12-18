import { Injectable } from '@angular/core';
import { Todo } from './todo.model';

@Injectable({
    providedIn: 'root',
})
export class TodoService {
    private todos: Todo[] = [
        { id: 1, text: 'Сделать лабу по Angular', completed: false },
        { id: 2, text: 'Повторить RxJS', completed: true },
        { id: 3, text: 'Написать README', completed: false },
    ];

    private nextId = 4;

    getTodos(): Todo[] {
        return this.todos;
    }

    add(text: string): void {
        const trimmed = text.trim();
        if (!trimmed) return;
        this.todos.push({
            id: this.nextId++,
            text: trimmed,
            completed: false,
        });
    }

    toggle(id: number): void {
        const todo = this.todos.find(t => t.id === id);
        if (todo) todo.completed = !todo.completed;
    }

    delete(id: number): void {
        this.todos = this.todos.filter(t => t.id !== id);
    }

    getActiveCount(): number {
        return this.todos.filter(t => !t.completed).length;
    }

    getCompletedCount(): number {
        return this.todos.filter(t => t.completed).length;
    }
}