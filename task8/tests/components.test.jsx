import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoForm from '../src/components/TodoForm';
import TodoItem from '../src/components/TodoItem';

describe('TodoForm', () => {
 
    it('рендерит поле ввода и кнопку', () => {
        render(<TodoForm onAdd={vi.fn()} />);

        expect(screen.getByPlaceholderText(/введите задачу/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /добавить/i })).toBeInTheDocument();
    });

    it('вызывает onAdd с текстом при отправке', async () => {
        const user = userEvent.setup();
        const handleAdd = vi.fn();

        render(<TodoForm onAdd={handleAdd} />);

        await user.type(screen.getByPlaceholderText(/введите задачу/i), 'Купить хлеб');
        await user.click(screen.getByRole('button', { name: /добавить/i }));

        expect(handleAdd).toHaveBeenCalledTimes(1);
        expect(handleAdd).toHaveBeenCalledWith('Купить хлеб');
    });

    it('не вызывает onAdd при пустом вводе', async () => {
        const user = userEvent.setup();
        const handleAdd = vi.fn();

        render(<TodoForm onAdd={handleAdd} />);

        await user.click(screen.getByRole('button', { name: /добавить/i }));

        expect(handleAdd).not.toHaveBeenCalled();
    });
});

describe('TodoItem', () => {
    it('вызывает onDelete с id при клике на удаление', async () => {
        const user = userEvent.setup();
        const handleDelete = vi.fn();
        const item = { id: 42, text: 'Сделать лабу', completed: false };

        render(
            <TodoItem
                item={item}
                onToggle={vi.fn()}
                onDelete={handleDelete}
            />
        );

        await user.click(screen.getByRole('button', { name: /✕/i }));

        expect(handleDelete).toHaveBeenCalledTimes(1);
        expect(handleDelete).toHaveBeenCalledWith(42);
    });

    it('вызывает onToggle с id при клике на чекбокс', async () => {
        const user = userEvent.setup();
        const handleToggle = vi.fn();
        const item = { id: 42, text: 'Сделать лабу', completed: false };

        render(
            <TodoItem
                item={item}
                onToggle={handleToggle}
                onDelete={vi.fn()}
            />
        );

        await user.click(screen.getByRole('checkbox'));

        expect(handleToggle).toHaveBeenCalledWith(42);
    });
});