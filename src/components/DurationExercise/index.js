import { useState, useEffect } from 'react';

// component for exercises that are based on duration (e.g., running, bicycling)
function DurationExercise({ name, onReturn }) {
    // state variables to track the elapsed time in milliseconds and whether the timer is active
    const [milliseconds, setMilliseconds] = useState(0);
    const [isActive, setIsActive] = useState(false);
    // useEffect hook to manage the timer based on the isActive state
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
    // function to format the elapsed time into a readable string (MM:SS.mmm)
    const formatTime = (totalMilliseconds) => {
        const minutes = Math.floor(totalMilliseconds / 60000).toString().padStart(2, "0");
        const seconds = Math.floor((totalMilliseconds % 60000) / 1000).toString().padStart(2, "0");
        const milliseconds = (totalMilliseconds % 1000).toString().padStart(2, "0");
        return `${minutes}:${seconds}.${milliseconds}`;
    }
    // render the component with the exercise name, formatted time, and buttons to start/stop, reset, and return to menu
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