import { useState, useEffect, useMemo, useCallback } from 'react';
import TodoForm from './components/TodoForm';
import Filters from './components/Filters';
import Stats from './components/Stats';
import TodoList from './components/TodoList';
import './App.css'; 

function App() {
    const [items, setItems] = useState([]);
    const [filter, setFilter] = useState('all'); 
    const [sort, setSort] = useState('newest');  

    useEffect(() => {
        const saved = localStorage.getItem('todo-items');
        if (saved) setItems(JSON.parse(saved));
    }, []);

    useEffect(() => {
        localStorage.setItem('todo-items', JSON.stringify(items));
    }, [items]);

    const addTodo = useCallback((text) => {
        const newTodo = {
            id: Date.now(),
            text,
            completed: false,
            createdAt: Date.now(),
        };
        setItems(prev => [newTodo, ...prev]);
    }, []);

    const toggleTodo = useCallback((id) => {
        setItems(prev =>
            prev.map(item =>
                item.id === id ? { ...item, completed: !item.completed } : item
            )
        );
    }, []);

    const deleteTodo = useCallback((id) => {
        setItems(prev => prev.filter(item => item.id !== id));
    }, []);

    const visibleItems = useMemo(() => {
        let result = items.filter(item => {
            if (filter === 'active') return !item.completed;
            if (filter === 'completed') return item.completed;
            return true;
        });

        result = [...result].sort((a, b) => {
            if (sort === 'newest') return b.createdAt - a.createdAt;
            if (sort === 'oldest') return a.createdAt - b.createdAt;
            if (sort === 'az') return a.text.localeCompare(b.text);
            return 0;
        });

        return result;
    }, [items, filter, sort]);

    return (
        <div className="app">
            <h1>Список задач</h1>
            <TodoForm onAdd={addTodo} />
            <Filters
                filter={filter}
                onFilterChange={setFilter}
                sort={sort}
                onSortChange={setSort}
            />
            <Stats items={items} />
            <TodoList
                items={visibleItems}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
            />
        </div>
    );
}

export default App;