import { useState } from 'react';

function RepetitionExercise({ name, onReturn }) {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h1>{name}</h1>
            <p>Reps: {count}</p>

            <button onClick={() => setCount(prev => prev + 1)}>+1</button>

            <button onClick={() => setCount(0)}>Reset</button>

            <button onClick={onReturn}>Back to Menu</button>
        </div>
    );
}

export default RepetitionExercise;