import { useMemo } from 'react';

function Stats({ items }) {
    const { total, active, completed } = useMemo(() => {
        return {
            total: items.length,
            active: items.filter(i => !i.completed).length,
            completed: items.filter(i => i.completed).length,
        };
    }, [items]);

    return (
        <div className="stats">
            <span>Всего: {total}</span>
            <span>Активных: {active}</span>
            <span>Выполнено: {completed}</span>
        </div>
    );
}

export default Stats;