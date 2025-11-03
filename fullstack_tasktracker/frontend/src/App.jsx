// src/App.jsx
import React from 'react';
import Navbar from './components/Navbar';
import TaskList from './components/Tasklist';


export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-4xl mx-auto p-4">
        <TaskList />
      </main>
    </div>
  );
}
