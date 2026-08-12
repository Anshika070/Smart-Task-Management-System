import React, { useState } from "react";
import {
  CalendarDays,
  Check,
  Circle,
  MoreHorizontal,
  Trash2,
} from "lucide-react";
import { displayDueDate } from "./taskHelpers";
import "./TaskCard.css";
export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const time =
    task.time &&
    new Date(`1970-01-01T${task.time}`).toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    });
  return (
    <article className={`task-card ${task.completed ? "is-complete" : ""}`}>
      <button
        className={`check ${task.completed ? "completed" : ""}`}
        onClick={() => onToggle(task._id)}
      >
        {task.completed && <Check size={14} color="white" strokeWidth={3} />}
      </button>
      <div className="task-copy">
        <h3>{task.title}</h3>
        <p>
          <span className={`tag ${task.category.toLowerCase()}`}>
            {task.category}
          </span>
          <span>
            <CalendarDays size={13} />
            {displayDueDate(task.dueDate)}
            {time && `, ${time}`}
          </span>
        </p>
      </div>
      <span className={`priority ${task.priority.toLowerCase()}`}>
        {task.priority}
      </span>
      <button onClick={onEdit}>
        <MoreHorizontal size={20} />
      </button>
      <button 
        className="danger" 
        onClick={() => setShowDeleteConfirm(true)}
      >
        <Trash2 size={17} />
      </button>

      {showDeleteConfirm && (
        <div className="overlay">
          <div className="modal" style={{ width: 'min(350px, 100%)', textAlign: 'center' }}>
            <div style={{ marginBottom: '16px', color: '#db6570' }}>
              <Trash2 size={40} style={{ margin: '0 auto' }} />
            </div>
            <h2 style={{ marginBottom: '8px' }}>Delete Task?</h2>
            <p style={{ marginBottom: '24px' }}>Are you sure you want to delete this task? This action cannot be undone.</p>
            <div className="two-cols">
              <button 
                onClick={() => setShowDeleteConfirm(false)}
                style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--line)', fontWeight: '600' }}
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  setShowDeleteConfirm(false);
                  onDelete(task._id);
                }}
                style={{ padding: '12px', borderRadius: '8px', background: '#db6570', color: '#fff', fontWeight: '600' }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
