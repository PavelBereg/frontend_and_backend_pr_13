import { useState } from 'react';

interface Props { onAdd: (text: string) => void; }

function AddTodoForm({ onAdd }: Props) {
  const [text, setText] = useState('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) { onAdd(text.trim()); setText(''); }
  };
  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
      <input 
        type="text" value={text} onChange={(e) => setText(e.target.value)} 
        placeholder="Добавить задачу..." style={{ flex: 1, padding: '8px' }} 
      />
      <button type="submit" style={{ padding: '8px', background: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer' }}>Добавить</button>
    </form>
  );
}
export default AddTodoForm;