
function TaskCard({
    id,
    title,
    description,
    priority,
    status,
    dueDate,
    onStatusChange,
    onDelete,
  }) 
  
  {
    const today = new Date()
today.setHours(0, 0, 0, 0)

const taskDueDate = dueDate
    ? new Date(`${dueDate}T00:00:00`)
    : null

const isOverdue =
    taskDueDate &&
    taskDueDate < today &&
    status !== 'Completed'

const isDueToday =
    taskDueDate &&
    taskDueDate.getTime() === today.getTime() &&
    status !== 'Completed'

    return (
      <article className="task-card">
        <div className="task-main">
          <div className="task-information">
            <h3 className={status === 'Completed' ? 'completed-title' : ''}>
              {title}
            </h3>
  
            <p>{description || 'No description provided.'}</p>
  
           {dueDate && (
    <div className="due-date-container">
        <span className="due-date">
            Due: {taskDueDate.toLocaleDateString()}
        </span>

        {isOverdue && (
            <span className="overdue-badge">
                Overdue
            </span>
        )}

        {isDueToday && (
            <span className="due-today-badge">
                Due today
            </span>
        )}
    </div>
)}
          </div>
  
          <div className="task-actions">
            <span className={`priority-badge ${priority.toLowerCase()}`}>
              {priority}
            </span>
  
            <select
              className="status-select"
              value={status}
              onChange={(event) =>
                onStatusChange(id, event.target.value)
              }
              aria-label={`Change status of ${title}`}
            >
              <option>To Do</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
  
            <button
              className="delete-button"
              onClick={() => onDelete(id)}
              aria-label={`Delete ${title}`}
              title="Delete task"
            >
              ✕
            </button>
          </div>
        </div>
      </article>
    )
  }
  
  export default TaskCard
  