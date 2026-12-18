import { describe, it, expect } from 'vitest';
import { filterTodos, sortTodos, getStats } from '../src/utils/todoUtils';

const sampleTodos = [
    { id: 1, text: 'Купить хлеб', completed: false, createdAt: 1000 },
    { id: 2, text: 'Сделать лабу', completed: true, createdAt: 3000 },
    { id: 3, text: 'Позвонить маме', completed: false, createdAt: 2000 },
];

describe('filterTodos', () => {
    it('возвращает только активные задачи', () => {
        const result = filterTodos(sampleTodos, 'active');
        expect(result).toHaveLength(2);
        expect(result.every(t => !t.completed)).toBe(true);
    });

    it('возвращает все задачи при фильтре "all"', () => {
        const result = filterTodos(sampleTodos, 'all');
        expect(result).toHaveLength(3);
        expect(result).toEqual(sampleTodos);
    });


    it('возвращает пустой массив, если нет завершённых задач', () => {
        const onlyActive = [
            { id: 1, text: 'Задача', completed: false, createdAt: 1000 },
        ];
        const result = filterTodos(onlyActive, 'completed');
        expect(result).toEqual([]);
    });
});

describe('sortTodos', () => {
    it('сортирует по алфавиту (А-Я)', () => {
        const result = sortTodos(sampleTodos, 'az');
        expect(result[0].text).toBe('Купить хлеб');
        expect(result[1].text).toBe('Позвонить маме');
        expect(result[2].text).toBe('Сделать лабу');
    });

    it('сортирует сначала новые', () => {
        const result = sortTodos(sampleTodos, 'newest');
        expect(result[0].id).toBe(2); 
        expect(result[2].id).toBe(1); 
    });

    it('возвращает пустой массив при пустом входе', () => {
        const result = sortTodos([], 'newest');
        expect(result).toEqual([]);
    });
});

describe('getStats', () => {
    it('правильно считает статистику', () => {
        const stats = getStats(sampleTodos);
        expect(stats).toEqual({ total: 3, active: 2, completed: 1 });
    });

    it('возвращает нули для пустого массива', () => {
        const stats = getStats([]);
        expect(stats).toEqual({ total: 0, active: 0, completed: 0 });
    });
});