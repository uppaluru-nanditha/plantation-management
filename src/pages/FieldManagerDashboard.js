import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import './FieldManagerDashboard.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const myTasks = [
  { id: 1, title: 'Inspect Section B crops', priority: 'High', status: 'Pending', due: 'Today' },
  { id: 2, title: 'Submit weekly report', priority: 'Medium', status: 'In Progress', due: 'Tomorrow' },
  { id: 3, title: 'Check irrigation system', priority: 'High', status: 'Completed', due: 'Yesterday' },
  { id: 4, title: 'Train new workers', priority: 'Low', status: 'Pending', due: 'Next Week' },
];

const resources = [
  { id: 1, name: 'Fertilizer', quantity: 150, unit: 'kg', status: 'Sufficient' },
  { id: 2, name: 'Water Supply', quantity: 5000, unit: 'L', status: 'Sufficient' },
  { id: 3, name: 'Pesticides', quantity: 20, unit: 'L', status: 'Low' },
  { id: 4, name: 'Seeds', quantity: 500, unit: 'kg', status: 'Sufficient' },
];

function FieldManagerDashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState(myTasks);
  const [activeTab, setActiveTab] = useState('tasks');

  const chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    datasets: [{
      label: 'Tasks Completed',
      data: [3, 5, 4, 6, 4, 7],
      backgroundColor: '#40916c',
      borderRadius: 8,
    }]
  };

  const updateStatus = (id, status) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status } : t));
  };

  return (
    <div className="fm-dashboard">
      <div className="fm-header">
        <div>
          <h1>🌱 Plantation Management</h1>
          <p>Field Manager Dashboard</p>
        </div>
        <div className="header-right">
          <span>👷 {user.name}</span>
          <button onClick={logout} className="logout-btn">Logout</button>
        </div>
      </div>

      <div className="fm-stats">
        <div className="fm-stat-card">
          <h3>My Tasks</h3>
          <p>{tasks.length}</p>
        </div>
        <div className="fm-stat-card">
          <h3>Completed</h3>
          <p>{tasks.filter(t => t.status === 'Completed').length}</p>
        </div>
        <div className="fm-stat-card">
          <h3>Pending</h3>
          <p>{tasks.filter(t => t.status === 'Pending').length}</p>
        </div>
        <div className="fm-stat-card">
          <h3>In Progress</h3>
          <p>{tasks.filter(t => t.status === 'In Progress').length}</p>
        </div>
      </div>

      <div className="fm-tabs">
        {['tasks', 'resources', 'report'].map(tab => (
          <button
            key={tab}
            className={`fm-tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'tasks' ? '📋 My Tasks' : tab === 'resources' ? '📦 Resources' : '📊 Report'}
          </button>
        ))}
      </div>

      {activeTab === 'tasks' && (
        <div className="fm-table-container">
          <h2>My Assigned Tasks</h2>
          <table className="fm-table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Priority</th>
                <th>Due</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map(task => (
                <tr key={task.id}>
                  <td>{task.title}</td>
                  <td><span className={`priority-badge ${task.priority.toLowerCase()}`}>{task.priority}</span></td>
                  <td>{task.due}</td>
                  <td><span className={`status-badge ${task.status.toLowerCase().replace(' ', '-')}`}>{task.status}</span></td>
                  <td>
                    <select
                      value={task.status}
                      onChange={e => updateStatus(task.id, e.target.value)}
                      className="status-select"
                    >
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'resources' && (
        <div className="fm-table-container">
          <h2>Resource Allocation</h2>
          <table className="fm-table">
            <thead>
              <tr>
                <th>Resource</th>
                <th>Quantity</th>
                <th>Unit</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {resources.map(r => (
                <tr key={r.id}>
                  <td>{r.name}</td>
                  <td>{r.quantity}</td>
                  <td>{r.unit}</td>
                  <td><span className={`status-badge ${r.status.toLowerCase()}`}>{r.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'report' && (
        <div className="fm-table-container">
          <h2>Weekly Performance Report</h2>
          <Bar data={chartData} options={{ responsive: true, plugins: { legend: { position: 'top' } } }} />
        </div>
      )}
    </div>
  );
}

export default FieldManagerDashboard;