import {startGame, stopGame, toggleSound} from "../app/gameSlice";
import {useAppDispatch, useAppSelector} from "../common/hooks";
import React, {useRef} from "react";


export const GamePanel = () => {
    const dispatch = useAppDispatch();
    const isRunning = useAppSelector(state => state.game.isRunning);
    const hitCount = useAppSelector(state => state.game.hitCount);
    const missCount = useAppSelector(state => state.game.missCount);
    const soundEnabled = useAppSelector(state => state.game.soundEnabled)

    const audioRef = useRef<HTMLAudioElement | null>(null)

    const toggleSoundHandler = () => {
        dispatch(toggleSound())
        if (soundEnabled) {
            audioRef.current = new Audio(require('../assets/sounds/bu.mp3'))
            audioRef.current.loop = true;
            audioRef.current.play().catch(e => console.log('Sound play failed:', e))
        } else {
            // Выключаем звук
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
                audioRef.current = null;
            }}
    }

        return (
            <div className="game-panel">
                <div>
                    <button onClick={toggleSoundHandler}>
                        {soundEnabled ? 'SOUND OFF' : 'SOUND ON'}
                    </button>
                    <button onClick={() => dispatch(isRunning ? stopGame() : startGame())}>
                        {isRunning ? 'STOP' : 'START'}
                    </button>
                </div>
                <div>
                    <div className="counter">HITS: <span>{hitCount}</span></div>
                    <div className="counter">MISS: <span>{missCount}</span></div>
                </div>

            </div>
        );
    };