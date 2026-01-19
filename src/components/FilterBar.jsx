function FilterBar({ currentFilter, setFilter }) {
    return (
        <div className="filter-group">
            {['all', 'active', 'completed'].map((f) => (
                <button
                    key={f}
                    className={`filter-btn ${currentFilter === f ? 'active' : ''}`}
                    onClick={() => setFilter(f)}
                >
                    {f === 'all' ? 'הכל' : f === 'active' ? 'פעילות' : 'הושלמו'}
                </button>
            ))}
        </div>
    );
}

export default FilterBar;