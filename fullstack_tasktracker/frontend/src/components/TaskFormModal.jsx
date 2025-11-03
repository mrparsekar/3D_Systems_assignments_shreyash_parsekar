import React, { useState, useEffect } from 'react';
import '../styles/taskformmodel.css';


export default function TaskFormModal({ visible, onClose, onSave, initial = {} }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'Low',
    status: 'Pending',
    due_date: ''
  });

  useEffect(() => {
    if (initial && Object.keys(initial).length) {
      setForm({
        title: initial.title || '',
        description: initial.description || '',
        priority: initial.priority || 'Low',
        status: initial.status || 'Pending',
        due_date: initial.due_date ? initial.due_date.slice(0,10) : ''
      });
    } else {
      setForm({ title: '', description: '', priority: 'Low', status: 'Pending', due_date: '' });
    }
  }, [initial, visible]);

  if (!visible) return null;

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.title.trim()) { alert('Title required'); return; }
    onSave(form);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>{initial.id ? 'Edit Task' : 'Add Task'}</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm">Title</label>
            <input name="title" value={form.title} onChange={handleChange}
              className="w-full" required />
          </div>

          <div>
            <label className="block text-sm">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange}
              className="w-full" rows="3" />
          </div>

          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px'}}>
            <div>
              <label className="block text-sm">Priority</label>
              <select name="priority" value={form.priority} onChange={handleChange} className="w-full">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            <div>
              <label className="block text-sm">Status</label>
              <select name="status" value={form.status} onChange={handleChange} className="w-full">
                <option>Pending</option>
                <option>Done</option>
              </select>
            </div>

            <div>
              <label className="block text-sm">Due Date</label>
              <input type="date" name="due_date" value={form.due_date} onChange={handleChange} className="w-full"/>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="cancel-btn">Cancel</button>
            <button type="submit" className="save-btn">
              {initial.id ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
