interface Props {
  filter: string;
  onFilterChange: (f: string) => void;
  activeCount: number;
  isDark: boolean;
}

function TodoFilters({ filter, onFilterChange, activeCount, isDark }: Props) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
      <span>Осталось: {activeCount}</span>
      <div>
        {['all', 'active', 'completed'].map((f) => (
          <button 
            key={f} onClick={() => onFilterChange(f)}
            style={{ 
              marginLeft: '5px', 
              background: filter === f ? '#007bff' : (isDark ? '#444' : '#f0f0f0'),
              color: filter === f ? 'white' : (isDark ? '#fff' : '#000'),
              border: 'none', padding: '5px', cursor: 'pointer'
            }}
          >
            {f === 'all' ? 'Все' : f === 'active' ? 'Активные' : 'Выполненные'}
          </button>
        ))}
      </div>
    </div>
  );
}
export default TodoFilters;