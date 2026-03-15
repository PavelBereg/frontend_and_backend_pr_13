import { useState } from 'react';

// Описываем типы для входящих данных (props)
interface Props {
  task: { id: number; text: string; completed: boolean };
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, text: string) => void;
  isDark: boolean; // Это свойство теперь будет использоваться
}

function TodoItem({ task, onToggle, onDelete, onEdit, isDark }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleSave = () => {
    onEdit(task.id, editText);
    setIsEditing(false);
  };

  return (
    <li style={{ 
      display: 'flex', 
      alignItems: 'center', 
      padding: '8px', 
      // Используем isDark, чтобы менять цвет
      borderBottom: `1px solid ${isDark ? '#444' : '#eee'}` 
    }}>
      <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
      {isEditing ? (
        <input 
          value={editText} 
          onChange={(e) => setEditText(e.target.value)} 
          onBlur={handleSave} 
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          autoFocus 
          style={{ flex: 1, marginLeft: '10px' }}
        />
      ) : (
        <span 
          onDoubleClick={() => setIsEditing(true)}
          style={{ 
            flex: 1, 
            marginLeft: '10px', 
            textDecoration: task.completed ? 'line-through' : 'none',
            color: task.completed ? '#999' : 'inherit'
          }}
        >
          {task.text}
        </span>
      )}
      <button onClick={() => onDelete(task.id)} style={{ marginLeft: '10px', background: 'red', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', padding: '4px 8px' }}>Удалить</button>
    </li>
  );
}

export default TodoItem;