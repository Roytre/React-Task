import { useState } from 'react';

function TaskItem({ task, deleteTask, toggleTask, editTask }) {
    const [isEditing, setIsEditing] = useState(false);
    const [newText, setNewText] = useState(task.text);

    const handleSave = (e) => {
        e.stopPropagation();
        editTask(task.id, newText);
        setIsEditing(false);
    };

    return (
        <div
            className={`task-item ${task.completed ? 'completed' : ''}`}
            onClick={() => !isEditing && toggleTask(task.id)}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                <input
                    type="checkbox"
                    checked={task.completed}
                    readOnly
                    style={{ cursor: 'pointer' }}
                />

                {isEditing ? (
                    <input
                        type="text"
                        value={newText}
                        onChange={(e) => setNewText(e.target.value)}
                        onBlur={handleSave}
                        onClick={(e) => e.stopPropagation()}
                        autoFocus
                        style={{ flex: 1, background: '#444', color: 'white', border: 'none', padding: '5px' }}
                    />
                ) : (
                    <span className={task.completed ? 'completed-text' : ''}>
            {task.text}
          </span>
                )}
            </div>

            <div className="btn-group" onClick={(e) => e.stopPropagation()}>
                {!isEditing && (
                    <button className="edit-btn" onClick={() => setIsEditing(true)}>ערוך</button>
                )}
                <button className="delete-btn" onClick={() => deleteTask(task.id)}>מחק</button>
            </div>
        </div>
    );
}

export default TaskItem;