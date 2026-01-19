import { useState, useEffect } from 'react';

function Bubbles({ onPop }) {
    const [bubbles, setBubbles] = useState([]);

    useEffect(() => {
        const interval = setInterval(() => {
            const newBubble = {
                id: crypto.randomUUID(),
                left: Math.floor(Math.random() * 90) + '%',
                size: Math.floor(Math.random() * 40 + 30) + 'px'
            };
            setBubbles(prev => [...prev, newBubble]);

            setTimeout(() => {
                setBubbles(prev => prev.filter(b => b.id !== newBubble.id));
            }, 8000);
        }, 1200);

        return () => clearInterval(interval);
    }, []);

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            pointerEvents: 'none',
            zIndex: 1
        }}>
            {bubbles.map(b => (
                <div
                    key={b.id}
                    className="bubble"
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onPop();
                        setBubbles(prev => prev.filter(bubble => bubble.id !== b.id));
                    }}
                    style={{
                        left: b.left,
                        width: b.size,
                        height: b.size,
                        pointerEvents: 'auto',
                        userSelect: 'none',
                        WebkitUserSelect: 'none'
                    }}
                />
            ))}
        </div>
    );
}

export default Bubbles;