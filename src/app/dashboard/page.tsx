'use client';
import { useState, useEffect } from 'react';

export default function Dashboard() {
  const [issues, setIssues] = useState([]);
  const [filter, setFilter] = useState('');

  // Fetch Issues with Filter
  useEffect(() => {
    const fetchIssues = async () => {
      const res = await fetch(`/api/issues${filter ? `?type=${filter}` : ''}`);
      const data = await res.json();
      setIssues(data);
    };
    fetchIssues();
  }, [filter]);

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Welcome back, User</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">New Issue</button>
      </header>

      {/* Filter Dropdown */}
      <div className="mb-6">
        <select 
          onChange={(e) => setFilter(e.target.value)}
          className="p-2 border rounded-md bg-white text-slate-700"
        >
          <option value="">All Issue Types</option>
          <option value="Cloud Security">Cloud Security</option>
          <option value="Reteam Assessment">Reteam Assessment</option>
          <option value="VAPT">VAPT</option>
        </select>
      </div>

      {/* Issue List */}
      <div className="grid gap-4">
        {issues.map((issue: any) => (
          <div key={issue.id} className="p-4 bg-white border rounded-lg flex justify-between items-center shadow-sm">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-tighter">{issue.type}</span>
              <h3 className="font-semibold text-slate-800">{issue.title}</h3>
            </div>
            <div className="flex gap-2">
              <button className="text-sm text-slate-500 hover:text-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
