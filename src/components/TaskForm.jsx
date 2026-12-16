// src/components/TaskForm.jsx
import { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Sedang');

  const terlaluPanjang = title.length > 60;
  const tidakValid = title.trim() === '' || terlaluPanjang;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tidakValid) return;
    onAddTask({
      id: Date.now(),
      title: title.trim(),
      priority,
      completed: false,
    });
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="baris">
        <input
          className="input"
          type="text"
          placeholder="Judul tugas..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select
          className="select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="Rendah">Rendah</option>
          <option value="Sedang">Sedang</option>
          <option value="Tinggi">Tinggi</option>
        </select>
        <button type="submit" className="tombol" disabled={tidakValid}>
          Tambah
        </button>
      </div>
      {terlaluPanjang && (
        <p className="galat">Judul maksimal 60 karakter ({title.length}/60).</p>
      )}
    </form>
  );
}

export default TaskForm;