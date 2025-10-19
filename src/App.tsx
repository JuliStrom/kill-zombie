import React from 'react';
import './App.css';
import {GamePanel} from "./components/GamePanel";
import {FieldOfPlay} from "./components/FieldOfPlay";

function App() {
    return (
        <div className="App">
            <GamePanel/>
            <FieldOfPlay/>
        </div>
    );
}

export default App;
