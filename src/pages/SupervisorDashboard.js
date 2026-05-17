import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import './SupervisorDashboard.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const initialWorkers = [
  { id: 1, name: 'Alice Brown', task: 'Harvesting', status: 'Active', productivity: 85 },
  { id: 2, name: 'Bob Wilson', task: 'Planting', status: 'Active', productivity: 92 },
  { id: 3, name: 'Carol Davis', task: 'Irrigation', status: 'On Break', productivity: 78 },
  { id: 4, name: 'David Lee', task: 'Fertilizing', status: 'Active', productivity: 88 },
  { id: 5, name: 'Emma Clark', task: 'Harvesting', status: 'Inactive', productivity: 65 },
];

const initialTasks = [
  { id: 1, title: 'Harvest Section A', assignedTo: 'Alice Brown', priority: 'High', status: 'In Progress' },
  { id: 2, title: 'Plant new seedlings', assignedTo: 'Bob Wilson', priority: 'Medium', status: 'In Progress' },
  { id: 3, title: 'Fix irrigation pipes', assignedTo: 'Carol Davis', priority: 'High', status: 'Pending' },
  { id: 4, title: 'Apply fertilizer', assignedTo: 'David Lee', priority: 'Low', status: 'Completed' },
];

function SupervisorDashboard() {
  const { user, logout } = useAuth();
  const [workers] = useState(initialWorkers);
  const [tasks, setTasks] = useState(initialTasks);
  const [activeTab, setActiveTab] = useState('overview');
  const [newTask, setNewTask] = useState({ title: '', assignedTo: '', priority: 'Medium' });

  const chartData = {
    labels: workers.map(w => w.name.split(' ')[0]),
    datasets: [{
      label: 'Productivity %',
      data: workers.map(w => w.productivity),
      backgroundColor: ['#2d6a4f', '#40916c', '#52b788', '#74c69d', '#95d5b2'],
      borderRadius: 8,
    }]
  };

  const addTask = () => {
    if (newTask.title && newTask.assignedTo) {
      setTasks([...tasks, { ...newTask, id: tasks.length + 1, status: 'Pending' }]);
      setNewTask({ title: '', assignedTo: '', priority: 'Medium' });
    }
  };

  const updateTaskStatus = (id, status) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status } : t));
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>🌱 Plantation Management</h1>
          <p>Supervisor Dashboard</p>
        </div>
        <div className="header-right">
          <span>👔 {user.name}</span>
          <button onClick={logout} className="logout-btn">Logout</button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Workers</h3>
          <p>{workers.length}</p>
        </div>
        <div className="stat-card">
          <h3>Active Workers</h3>
          <p>{workers.filter(w => w.status === 'Active').length}</p>
        </div>
        <div className="stat-card">
          <h3>Total Tasks</h3>
          <p>{tasks.length}</p>
        </div>
        <div className="stat-card">
          <h3>Completed Tasks</h3>
          <p>{tasks.filter(t => t.status === 'Completed').length}</p>
        </div>
      </div>

      <div className="tabs">
        {['overview', 'workers', 'tasks'].map(tab => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'overview' ? '📊 Overview' : tab === 'workers' ? '👷 Workers' : '📋 Tasks'}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="chart-container">
          <h2>Worker Productivity Report</h2>
          <Bar data={chartData} options={{ responsive: true, plugins: { legend: { position: 'top' } } }} />
        </div>
      )}

      {activeTab === 'workers' && (
        <div className="table-container">
          <h2>Worker Monitoring</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Task</th>
                <th>Status</th>
                <th>Productivity</th>
              </tr>
            </thead>
            <tbody>
              {workers.map(worker => (
                <tr key={worker.id}>
                  <td>{worker.name}</td>
                  <td>{worker.task}</td>
                  <td><span className={`status-badge ${worker.status.toLowerCase().replace(' ', '-')}`}>{worker.status}</span></td>
                  <td>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${worker.productivity}%` }}></div>
                      <span>{worker.productivity}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'tasks' && (
        <div className="table-container">
          <h2>Task Management</h2>
          <div className="add-task">
            <input
              placeholder="Task title"
              value={newTask.title}
              onChange={e => setNewTask({ ...newTask, title: e.target.value })}
              className="task-input"
            />
            <input
              placeholder="Assign to"
              value={newTask.assignedTo}
              onChange={e => setNewTask({ ...newTask, assignedTo: e.target.value })}
              className="task-input"
            />
            <select
              value={newTask.priority}
              onChange={e => setNewTask({ ...newTask, priority: e.target.value })}
              className="task-input"
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
            <button onClick={addTask} className="add-btn">+ Add Task</button>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Assigned To</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map(task => (
                <tr key={task.id}>
                  <td>{task.title}</td>
                  <td>{task.assignedTo}</td>
                  <td><span className={`priority-badge ${task.priority.toLowerCase()}`}>{task.priority}</span></td>
                  <td><span className={`status-badge ${task.status.toLowerCase().replace(' ', '-')}`}>{task.status}</span></td>
                  <td>
                    <select
                      value={task.status}
                      onChange={e => updateTaskStatus(task.id, e.target.value)}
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
    </div>
  );
}

export default SupervisorDashboard;