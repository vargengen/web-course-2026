function Filters({ filter, onFilterChange, sort, onSortChange }) {
    return (
        <div className="filters">
            <div className="filter-buttons">
                {['all', 'active', 'completed'].map(f => (
                    <button
                        key={f}
                        type="button"
                        className={filter === f ? 'active' : ''}
                        onClick={() => onFilterChange(f)}
                    >
                        {f === 'all' ? 'Все' : f === 'active' ? 'Активные' : 'Завершённые'}
                    </button>
                ))}
            </div>

            <select 
                className="sort-select" 
                value={sort} 
                onChange={(e) => onSortChange(e.target.value)}
            >
                <option value="newest">Сначала новые</option>
                <option value="oldest">Сначала старые</option>
                <option value="az">По алфавиту (А-Я)</option>
            </select>
        </div>
    );
}

export default Filters;