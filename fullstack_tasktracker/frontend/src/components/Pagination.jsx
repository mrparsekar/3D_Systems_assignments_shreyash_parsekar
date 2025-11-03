import React from 'react';
import '../styles/pagination.css';


export default function Pagination({meta, onPageChange}) {
  if (!meta) return null;
  const {page, limit, total} = meta;
  const last = Math.max(1, Math.ceil(total / limit || 1));
  const prev = page > 1 ? page - 1 : 1;
  const next = page < last ? page + 1 : last;

  return (
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1rem'}}>
      <div className="text-sm text-gray-600">
        Page {page} of {last} — {total} tasks
      </div>
      <div className="pagination">
        <button onClick={() => onPageChange(1)}>First</button>
        <button onClick={() => onPageChange(prev)}>Prev</button>
        <button onClick={() => onPageChange(next)}>Next</button>
        <button onClick={() => onPageChange(last)}>Last</button>
      </div>
    </div>
  );
}
