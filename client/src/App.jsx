
import { useState, useEffect } from 'react'
import './App.css'
import TaskCard from './TaskCard'

const API_URL = 'http://localhost:5000/api/tasks'

function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [dueDate, setDueDate] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const completedTasks = tasks.filter(
    task => task.status === 'Completed'
).length

const pendingTasks = tasks.filter(
    task => task.status !== 'Completed'
).length

// Get today's date in YYYY-MM-DD format
const now = new Date()
const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0')
].join('-')

// Count overdue tasks
const overdueTasks = tasks.filter(task =>
    task.dueDate &&
    task.dueDate < today &&
    task.status !== 'Completed'
).length

const filteredTasks = tasks.filter(task => {
  const matchesStatus =
      filter === 'All' ||
      task.status === filter

  const matchesOverdue =
      filter === 'Overdue' &&
      task.dueDate &&
      task.dueDate < today &&
      task.status !== 'Completed'

  const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (task.description || '').toLowerCase().includes(searchTerm.toLowerCase())

  return (matchesStatus || matchesOverdue) && matchesSearch
})


      
      const handleAddTask = async (e) => {
        e.preventDefault();
    
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    title,
                    description,
                    priority,
                    status: 'To Do',
                    dueDate: dueDate || null
                })
            });
    
            if (!response.ok) {
                throw new Error('Failed to create task');
            }
    
            const newTask = await response.json();
    
            setTasks(prevTasks => [newTask, ...prevTasks]);
    
            setTitle('');
            setDescription('');
            setPriority('Medium');
            setDueDate('');
            setShowForm(false);
    
        } catch (error) {
            console.error('Error creating task:', error);
            alert('Could not save your task.');
        }
    };

    const handleStatusChange = async (id, newStatus) => {
      const task = tasks.find(task => task.id === id);
  
      if (!task) return;
  
      try {
          const response = await fetch(`${API_URL}/${id}`, {
              method: 'PUT',
              headers: {
                  'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                  ...task,
                  status: newStatus
              })
          });
  
          if (!response.ok) {
              throw new Error('Failed to update task');
          }
  
          const updatedTask = await response.json();
  
          setTasks(prevTasks =>
              prevTasks.map(task =>
                  task.id === id ? updatedTask : task
              )
          );
  
      } catch (error) {
          console.error('Error updating task:', error);
          alert('Could not update task status.');
      }
  };

  const handleDeleteTask = async (id) => {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Failed to delete task');
        }

        setTasks(prevTasks =>
            prevTasks.filter(task => task.id !== id)
        );

    } catch (error) {
        console.error('Error deleting task:', error);
        alert('Could not delete task.');
    }
};

  useEffect(() => {
    const fetchTasks = async () => {
      try {
          setError('')
  
          const response = await fetch(API_URL)
  
          if (!response.ok) {
              throw new Error('Failed to fetch tasks')
          }
  
          const data = await response.json()
          setTasks(data)
  
      } catch (error) {
          console.error('Error loading tasks:', error)
          setError('Unable to load tasks. Please try again.')
      } finally {
          setLoading(false)
      }
  }

    fetchTasks();
}, []);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">T</span>
          <span>TaskFlow</span>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <nav>
          <a href="#dashboard" className="nav-link active">
            <span>▦</span> Dashboard
          </a>
          <a href="#tasks" className="nav-link">
            <span>☷</span> My Tasks
          </a>
        </nav>

        <div className="sidebar-bottom">
          <p>Stay focused. Get things done.</p>
          <span>TaskFlow v1.0</span>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <span>My Workspace / Dashboard</span>
          <span className="profile">TF</span>
        </header>

        <section className="welcome-section">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h1>Good evening!</h1>
            <p className="welcome-text">
              Here's an overview of your productivity.
            </p>
          </div>

          <button
            className="primary-button"
            onClick={() => setShowForm(!showForm)}
          >
            + Add new task
          </button>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon purple">▦</span>
            <p>Total tasks</p>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <span className="stat-icon orange">◷</span>
            <p>Pending tasks</p>
            <h2>{pendingTasks}</h2>
          </div>

          <div className="stat-card">
            <span className="stat-icon green">✓</span>
            <p>Completed tasks</p>
            <h2>{completedTasks}</h2>
          </div>

          <div className="stat-card">
    <span className="stat-icon red">!</span>
    <p>Overdue tasks</p>
    <h2>{overdueTasks}</h2>
</div>
        </section>

        {showForm && (
          <section className="form-card">
            <div className="section-heading">
              <h2>Create a task</h2>
              <button
                className="close-button"
                onClick={() => setShowForm(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddTask}>
              <label>
                Task title
                <input
                  type="text"
                  placeholder="What needs to be done?"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  required
                />
              </label>

              <label>
                Description
                <textarea
                  placeholder="Add some details..."
                  value={description}
                  onChange={(event) =>
                    setDescription(event.target.value)
                  }
                />
              </label>

              <div className="form-row">
                <label>
                  Priority
                  <select
                    value={priority}
                    onChange={(event) =>
                      setPriority(event.target.value)
                    }
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </label>

                <label>
                  Due date
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(event) =>
                      setDueDate(event.target.value)
                    }
                  />
                </label>
              </div>

              <button type="submit" className="primary-button">
                Create task
              </button>
            </form>
          </section>
        )}

        <section className="tasks-section" id="tasks">
          <div className="section-heading">
            <div>
              <h2>My tasks</h2>
              <p>Manage and track your daily activities.</p>
            </div>
          </div>
          <div className="task-controls">
    <input
        type="text"
        placeholder="Search tasks..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        className="search-input"
    />

    <div className="filter-bar">
    {['All', 'To Do', 'In Progress', 'Completed', 'Overdue'].map(
            (status) => (
                <button
                    key={status}
                    className={`filter-button ${
                        filter === status ? 'selected' : ''
                    }`}
                    onClick={() => setFilter(status)}
                >
                    {status}
                </button>
            )
        )}
    </div>
</div>
          <div className="task-list">
    {loading ? (
        <p>Loading tasks...</p>
    ) : error ? (
        <p>{error}</p>
    ) : filteredTasks.length > 0 ? (
        filteredTasks.map((task) => (
            <TaskCard
                key={task.id}
                {...task}
                onStatusChange={handleStatusChange}
                onDelete={handleDeleteTask}
            />
        ))
    ) : (
        <div className="empty-state">
            <h3>No tasks found</h3>
            <p>Try another filter or create a new task.</p>
        </div>
    )}
</div>
        </section>

        <footer>
          Built with React · TaskFlow
        </footer>
      </main>
    </div>
  )
}

export default App
