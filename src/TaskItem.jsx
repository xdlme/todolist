import React from "react";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item${task.done ? " done" : ""}`}>
      <div className="checkbox" onClick={() => onToggle(task.id)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="3">
          <path d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <span className="task-text">{task.text}</span>
      <button className="delete-btn" onClick={() => onDelete(task.id)}>
        ✕
      </button>
    </li>
  );
}
