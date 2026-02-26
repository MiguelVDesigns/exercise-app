import { useState } from 'react';

// component for exercises that are based on repetitions (e.g., push-ups, sit-ups)
function RepetitionExercise({ name, onReturn }) {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h1>{name}</h1>
            <p>Reps: {count}</p>
            {/* button to increment the count of repetitions */}
            <button onClick={() => setCount(prev => prev + 1)}>+1</button>
            {/* button to reset the count of repetitions */}
            <button onClick={() => setCount(0)}>Reset</button>

            <button onClick={onReturn}>Back to Menu</button>
        </div>
    );
}

export default RepetitionExercise;