import { useState, useEffect } from 'react';

function DurationExercise({ name, onReturn }) {
    const [milliseconds, setMilliseconds] = useState(0);
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        let timer;
        if (isActive) {
            timer = setInterval(() => {
                setMilliseconds(prev => prev + 10);
            }, 10);
        } else {
            clearInterval(timer);
        }
        return () => clearInterval(timer);
    }, [isActive]);

    const formatTime = (totalMilliseconds) => {
        const minutes = Math.floor(totalMilliseconds / 60000).toString().padStart(2, "0");
        const seconds = Math.floor((totalMilliseconds % 60000) / 1000).toString().padStart(2, "0");
        const milliseconds = (totalMilliseconds % 1000).toString().padStart(2, "0");
        return `${minutes}:${seconds}.${milliseconds}`;
    }

    return (
        <div>
            <h1>{name}</h1>
            <p>Time: {formatTime(milliseconds)}</p>

            <button onClick={() => setIsActive(!isActive)}>
                {isActive ? "Stop" : "Start"}
            </button>

            <button onClick={() => { setIsActive(false); setMilliseconds(0); }}>
                Reset
            </button>

            <button onClick={onReturn}>
                Return
            </button>
        </div>
    );
}

export default DurationExercise;