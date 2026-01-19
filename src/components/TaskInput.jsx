import { useState } from 'react';

function TaskInput({ addTask }) {
    const [text, setText] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            addTask(text);
            setText('');
        }
    };

    return (
        <form className="input-group" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="הוסף משימה חדשה..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button type="submit" className="add-btn">הוסף</button>
        </form>
    );
}

export default TaskInput;