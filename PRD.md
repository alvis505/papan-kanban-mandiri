# PRD: Papan Kanban Tugas Mandiri

## 1. Ringkasan
Aplikasi web satu halaman untuk mencatat dan memantau tugas pribadi. Dibangun dengan React + Vite (JavaScript, `.jsx`). Data disimpan di `localStorage`.

## 2. Iterasi
### Iterasi 1 - Komponen `TaskForm.jsx`
- Input judul tugas (wajib diisi, maksimal 60 karakter).
- Dropdown prioritas: Rendah, Sedang, Tinggi (default Sedang).
- Tombol submit nonaktif jika judul kosong atau lebih dari 60 karakter.
- Saat submit memanggil `onAddTask(newTask)` lalu mengosongkan input.

### Iterasi 2 - Komponen `TaskList.jsx`
- Props: `tasks`, `onToggleTask`, `onDeleteTask`.
- Filter status: Semua, Aktif, Selesai.
- Badge prioritas: Tinggi merah, Sedang kuning, Rendah hijau.
- Jika hasil filter kosong tampilkan pesan.

## 3. Kontrak Data
```json
{ "id": 1734230000000, "title": "Menulis laporan", "priority": "Tinggi", "completed": false }
```
- `id`: number (Date.now()), `title`: string, `priority`: "Rendah" | "Sedang" | "Tinggi", `completed`: boolean.

## 4. Kriteria Penerimaan
- Pembaruan state wajib immutable (spread, map, filter; tanpa push/splice).
- Key localStorage: `kanban-mandiri-tasks`.
- `npm run build` lulus tanpa error maupun warning.