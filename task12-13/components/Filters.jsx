export default function Filters({ filters, onChange, categories }) {
    const handleChange = (key, value) => onChange({ ...filters, [key]: value });

    return (
        <div className="filters">
            <select value={filters.category_id} onChange={(e) => handleChange('category_id', e.target.value)}>
                <option value="">Все категории</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <select value={filters.type} onChange={(e) => handleChange('type', e.target.value)}>
                <option value="">Все типы</option>
                <option value="income">Доходы</option>
                <option value="expense">Расходы</option>
            </select>
            <input type="date" value={filters.from} onChange={(e) => handleChange('from', e.target.value)} />
            <input type="date" value={filters.to} onChange={(e) => handleChange('to', e.target.value)} />
        </div>
    );
}