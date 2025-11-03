import React, { useEffect, useState } from 'react';
import API from '../api';
import TaskFormModal from './TaskFormModal';
import Pagination from './Pagination';
import '../styles/tasklist.css';


export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [meta, setMeta] = useState({page:1, limit:10, total:0});
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({ status: '', priority: '', search: '', sortBy: 'created_at', order: 'desc' });
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => { fetchTasks(1); /* eslint-disable-next-line */ }, []);

  async function fetchTasks(page = 1) {
    setLoading(true);
    try {
      const params = {
        page,
        limit: meta.limit,
        ...(filters.status ? {status: filters.status} : {}),
        ...(filters.priority ? {priority: filters.priority} : {}),
        ...(filters.search ? {search: filters.search} : {}),
        sortBy: filters.sortBy,
        order: filters.order
      };
      const res = await API.get('/tasks', { params });
      setTasks(res.data.data || []);
      setMeta(res.data.meta || {page, limit:10, total: (res.data.meta && res.data.meta.total) || 0});
    } catch (err) {
      console.error(err);
      alert('Error fetching tasks');
    } finally { setLoading(false); }
  }

  function onPageChange(newPage) { fetchTasks(newPage); }

  function openAdd() { setEditing(null); setShowModal(true); }
  function openEdit(task) { setEditing(task); setShowModal(true); }

  async function handleSave(form) {
    try {
      if (editing && editing.id) {
        await API.put(`/tasks/${editing.id}`, form);
        alert('Task updated');
      } else {
        await API.post('/tasks', form);
        alert('Task created');
      }
      setShowModal(false);
      fetchTasks(meta.page);
    } catch (err) {
      console.error(err);
      alert('Failed to save');
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this task?')) return;
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks(meta.page);
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  }

  async function toggleStatus(task) {
    try {
      await API.put(`/tasks/${task.id}`, { status: task.status === 'Pending' ? 'Done' : 'Pending' });
      fetchTasks(meta.page);
    } catch (err) {
      console.error(err);
      alert('Update failed');
    }
  }

  function handleFilterChange(e) { setFilters(prev => ({ ...prev, [e.target.name]: e.target.value })); }
  async function applyFilters() { fetchTasks(1); }
  function resetFilters() { setFilters({ status: '', priority: '', search: '', sortBy: 'created_at', order: 'desc' }); fetchTasks(1); }

  async function exportCSV() {
    try {
      // Fetch ALL tasks with current filters (no pagination limit)
      const params = {
        page: 1,
        limit: 10000, // Large number to get all tasks
        ...(filters.status ? {status: filters.status} : {}),
        ...(filters.priority ? {priority: filters.priority} : {}),
        ...(filters.search ? {search: filters.search} : {}),
        sortBy: filters.sortBy,
        order: filters.order
      };
      const res = await API.get('/tasks', { params });
      const allTasks = res.data.data || [];
      
      if (!allTasks || !allTasks.length) { alert('No tasks to export'); return; }
      
      const headers = ['id','title','description','status','priority','due_date','created_at'];
      const rows = allTasks.map(t => headers.map(h => (t[h] === null || t[h] === undefined) ? '' : String(t[h]).replace(/\n/g,' ')));
      const csvContent = [headers.join(','), ...rows.map(r => r.map(field => `"${field.replace(/"/g,'""')}"`).join(','))].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `tasks_export_${new Date().toISOString().slice(0,10)}.csv`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Export failed:', err);
      alert('Failed to export tasks');
    }
  }

  return (
    <div className="tasklist-container">
      <div className="tasklist-header">
        <h2 className="text-2xl font-semibold">Tasks</h2>
        <div style={{display: 'flex', gap: '0.5rem'}}>
          <button onClick={openAdd} className="add-task-btn">Add Task</button>
          <button onClick={exportCSV} style={{padding: '8px 14px', border: '1px solid #d1d5db', borderRadius: '8px', background: 'white', cursor: 'pointer'}}>Export CSV</button>
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow-sm">
        <div className="task-filters">
          <select name="status" value={filters.status} onChange={handleFilterChange}>
            <option value="">All status</option>
            <option>Pending</option>
            <option>Done</option>
          </select>

          <select name="priority" value={filters.priority} onChange={handleFilterChange}>
            <option value="">All priority</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <select name="sortBy" value={filters.sortBy} onChange={handleFilterChange}>
            <option value="created_at">Sort by: Created</option>
            <option value="due_date">Sort by: Due date</option>
            <option value="priority">Sort by: Priority</option>
          </select>

          <select name="order" value={filters.order} onChange={handleFilterChange}>
            <option value="desc">Desc</option>
            <option value="asc">Asc</option>
          </select>
        </div>

        <div style={{display: 'flex', gap: '0.5rem', marginBottom: '1rem'}}>
          <input name="search" value={filters.search} onChange={handleFilterChange} placeholder="Search title..." style={{flex: 1, border: '1px solid #d1d5db', padding: '8px', borderRadius: '6px'}}/>
          <button onClick={applyFilters} style={{padding: '8px 12px', background: '#2563eb', color: 'white', borderRadius: '6px', cursor: 'pointer'}}>Apply</button>
          <button onClick={resetFilters} style={{padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', background: 'white', cursor: 'pointer'}}>Reset</button>
        </div>

        <div className="overflow-x-auto">
          <table className="task-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Due</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="7" style={{textAlign: 'center', padding: '1rem'}}>Loading...</td></tr>
              ) : tasks.length === 0 ? (
                <tr><td colSpan="7" style={{textAlign: 'center', padding: '1rem'}}>No tasks</td></tr>
              ) : tasks.map((t, idx) => (
                <tr key={t.id}>
                  <td>{(meta.page - 1) * meta.limit + idx + 1}</td>
                  <td>{t.title}</td>
                  <td>{t.priority}</td>
                  <td>
                    <button onClick={() => toggleStatus(t)} style={{padding: '4px 8px', borderRadius: '6px', cursor: 'pointer', background: t.status === 'Done' ? '#d1fae5' : '#fef3c7', border: 'none'}}>
                      {t.status}
                    </button>
                  </td>
                  <td>{t.due_date ? t.due_date.slice(0,10) : '-'}</td>
                  <td>{t.created_at ? new Date(t.created_at).toLocaleString() : '-'}</td>
                  <td style={{display: 'flex', gap: '0.5rem'}}>
                    <button onClick={() => openEdit(t)} style={{padding: '4px 8px', border: '1px solid #d1d5db', borderRadius: '6px', background: 'white', cursor: 'pointer'}}>Edit</button>
                    <button onClick={() => handleDelete(t.id)} style={{padding: '4px 8px', border: '1px solid #d1d5db', borderRadius: '6px', background: 'white', cursor: 'pointer'}}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Pagination meta={meta} onPageChange={onPageChange} />
      </div>

      <TaskFormModal visible={showModal} onClose={() => setShowModal(false)} onSave={handleSave} initial={editing || {}} />
    </div>
  );
}
