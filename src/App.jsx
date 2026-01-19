import { useState, useEffect } from 'react'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import FilterBar from './components/FilterBar'
import Bubbles from './components/Bubbles'

function App() {
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem('tasks');
        return savedTasks ? JSON.parse(savedTasks) : [];
    });

    const [popCount, setPopCount] = useState(0);
    const [filter, setFilter] = useState('all'); // הפילטר נשמר כאן בנפרד

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (text) => {
        const newTask = { id: crypto.randomUUID(), text, completed: false };
        setTasks([...tasks, newTask]);
    };

    const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));

    const toggleTask = (id) => {
        // עדכון המשימות בלבד, ללא שינוי של ה-Filter State
        setTasks(prevTasks => prevTasks.map(t =>
            t.id === id ? { ...t, completed: !t.completed } : t
        ));
    };

    const editTask = (id, newText) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, text: newText } : t));
    };

    const clearCompleted = () => setTasks(tasks.filter(t => !t.completed));

    const filteredTasks = tasks.filter(t => {
        if (filter === 'active') return !t.completed;
        if (filter === 'completed') return t.completed;
        return true;
    });

    return (
        <>
            <div className="bubble-counter">
                פוצצת {popCount} בועות במקום לסיים את העבודה שלך
            </div>

            <Bubbles onPop={() => setPopCount(prev => prev + 1)} />

            <div className="app-container">
                <h1>ניהול משימות</h1>
                <TaskInput addTask={addTask} />
                <FilterBar currentFilter={filter} setFilter={setFilter} />
                <TaskList
                    tasks={filteredTasks}
                    deleteTask={deleteTask}
                    toggleTask={toggleTask}
                    editTask={editTask}
                />

                <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#94a3b8', fontSize: '14px' }}>
                    <span>נותרו: {tasks.filter(t => !t.completed).length}</span>
                    <button
                        onClick={clearCompleted}
                        disabled={!tasks.some(t => t.completed)}
                        style={{
                            background: 'none', border: '1px solid #ef4444', color: '#ef4444',
                            padding: '4px 12px', borderRadius: '8px', cursor: 'pointer',
                            opacity: tasks.some(t => t.completed) ? 1 : 0.4
                        }}
                    >
                        ניקוי הושלמו
                    </button>
                </div>
            </div>
        </>
    )
}

export default App