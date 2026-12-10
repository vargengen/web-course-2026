import { memo } from 'react';

function TodoItem({ item, onToggle, onDelete }) {
    return (
        <li className={`todo-item ${item.completed ? 'completed' : ''}`}>
            <input
                type="checkbox"
                checked={item.completed}
                onChange={() => onToggle(item.id)}
            />
            <span className="text">{item.text}</span>
            <button 
                type="button"
                className="delete" 
                onClick={() => onDelete(item.id)}
                title="Удалить"
            >
                ✕
            </button>
        </li>
    );
}

export default memo(TodoItem);