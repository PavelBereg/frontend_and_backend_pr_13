import { useState, useEffect } from 'react';
import AddTodoForm from './components/AddTodoForm.tsx';
import TodoFilters from './components/TodoFilters.tsx';
import TodoItem from './components/TodoItem.tsx';

// 1. Описываем структуру задачи для TypeScript
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

function App() {
  // Указываем, что в состоянии лежит массив объектов Todo
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState<string>('all');
  
  const [isDark, setIsDark] = useState<boolean>(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    document.body.style.backgroundColor = isDark ? '#121212' : '#ffffff';
    document.body.style.color = isDark ? '#ffffff' : '#333333';
  }, [isDark]);

  // Указываем типы аргументов: text - строка, id - число
  const addTodo = (text: string) => {
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const editTodo = (id: number, newText: string) => {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter((todo) => !todo.completed).length;

  return (
    <div style={{
      maxWidth: '600px',
      margin: '40px auto',
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: isDark ? '#1e1e1e' : '#f9f9f9',
      borderRadius: '8px',
      boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
      color: isDark ? '#ffffff' : '#333'
    }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
        <button onClick={() => setIsDark(!isDark)} style={{ padding: '8px', cursor: 'pointer', borderRadius: '4px' }}>
          {isDark ? '☀️ Светлая' : '🌙 Темная'}
        </button>
      </div>

      <h1 style={{ textAlign: 'center' }}>Менеджер задач</h1>

      <AddTodoForm onAdd={addTodo} />

      <TodoFilters 
        filter={filter} 
        onFilterChange={setFilter} 
        activeCount={activeCount} 
        isDark={isDark} 
      />

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filteredTodos.map(todo => (
          <TodoItem
            key={todo.id}
            task={todo}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
            isDark={isDark}
          />
        ))}
      </ul>

      {todos.length > 0 && (
        <button
          onClick={() => setTodos([])}
          style={{ marginTop: '20px', padding: '10px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', width: '100%' }}
        >
          Очистить всё
        </button>
      )}
    </div>
  );
}

export default App;