// src/components/TaskList.jsx
import { useState } from 'react';

const FILTERS = ['Semua', 'Aktif', 'Selesai'];

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  const [filter, setFilter] = useState('Semua');
  const [keyword, setKeyword] = useState('');

  const filteredTasks = tasks
    .filter((t) => {
      if (filter === 'Aktif') return !t.completed;
      if (filter === 'Selesai') return t.completed;
      return true;
    })
    .filter((t) =>
      t.title.toLowerCase().includes(keyword.trim().toLowerCase())
    );
  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div>
      <div className="baris">
        <input
          className="input"
          type="search"
          placeholder="Cari tugas..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </div>
      <div className="baris">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className={`tombol tombol-filter ${filter === f ? 'aktif' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <p>{completedCount} dari {tasks.length} selesai</p>
      {filteredTasks.length === 0 ? (
        <p className="kosong">Tidak ada tugas yang cocok.</p>
      ) : (
        <ul className="daftar-tugas">
          {filteredTasks.map((task) => (
            <li key={task.id} className="item-tugas">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
              />
              <span className={`judul-tugas ${task.completed ? 'selesai' : ''}`}>
                {task.title}
              </span>
              <span className={`badge badge-${task.priority}`}>{task.priority}</span>
              <button
                type="button"
                className="tombol tombol-hapus"
                onClick={() => onDeleteTask(task.id)}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;