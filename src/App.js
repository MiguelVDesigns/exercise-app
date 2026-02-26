import { useState } from 'react';
import RepetitionExercise from './components/RepetitionExercise';
import DurationExercise from './components/DurationExercise';

function App() {
    const [currentScreen, setCurrentScreen] = useState("menu");
    const [selectedExercise, setSelectedExercise] = useState("");

let content;

if (currentScreen === "menu") {
    content = (
        <div>
            <h1>Go Do Something!</h1>
            <p>Select an exercise:</p>
            <button onClick={() => { setCurrentScreen("repetition"); setSelectedExercise("Push-ups"); }}>Push-ups</button>
            <br /><br />
            <button onClick={() => { setCurrentScreen("duration"); setSelectedExercise("Bicycling"); }}>Bicycling</button>
            <br /><br />
            <button onClick={() => { setCurrentScreen("repetition"); setSelectedExercise("Jumping Jacks"); }}>Jumping Jacks</button>
            <br /><br />
            <button onClick={() => { setCurrentScreen("duration"); setSelectedExercise("Running"); }}>Running</button>
            <br /><br />
            <button onClick={() => { setCurrentScreen("repetition"); setSelectedExercise("Sit-ups"); }}>Sit-ups</button>
        </div>
    );
} else if (currentScreen === "repetition") {
    content = <RepetitionExercise name={selectedExercise} onReturn={() => setCurrentScreen("menu")} />;
} else if (currentScreen === "duration") {
    content = <DurationExercise name={selectedExercise} onReturn={() => setCurrentScreen("menu")} />;
}

return (
    <div className="App">
        {content}
    </div>
    );
}

export default App;