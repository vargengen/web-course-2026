/**
 * Фильтрует задачи по типу
 * @param {Array} items - массив задач
 * @param {string} filter - 'all' | 'active' | 'completed'
 * @returns {Array}
 */
export function filterTodos(items, filter) {
    if (filter === 'active') {
        return items.filter(item => !item.completed);
    }
    if (filter === 'completed') {
        return items.filter(item => item.completed);
    }
    return items;
}

/**
 * Сортирует задачи
 * @param {Array} items - массив задач
 * @param {string} sort - 'newest' | 'oldest' | 'az'
 * @returns {Array} - новый массив (не мутирует исходный)
 */
export function sortTodos(items, sort) {
    const copy = [...items]; // ← не мутируем исходный массив

    if (sort === 'newest') {
        return copy.sort((a, b) => b.createdAt - a.createdAt);
    }
    if (sort === 'oldest') {
        return copy.sort((a, b) => a.createdAt - b.createdAt);
    }
    if (sort === 'az') {
        return copy.sort((a, b) => a.text.localeCompare(b.text));
    }
    return copy;
}

/**
 * Считает статистику
 * @param {Array} items
 * @returns {{ total: number, active: number, completed: number }}
 */
export function getStats(items) {
    return {
        total: items.length,
        active: items.filter(i => !i.completed).length,
        completed: items.filter(i => i.completed).length,
    };
}