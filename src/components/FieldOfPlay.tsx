
import * as React from 'react';
import {useAppDispatch, useAppSelector} from "../common/hooks";
import {useEffect} from "react";
import {clearBlood, registerHit, registerMiss} from "../app/gameSlice";
import zombieImg from '../assets/images/zombie.png'
import hitImg from '../assets/images/blood.png'

export const FieldOfPlay = () => {
    const dispatch = useAppDispatch();
    const { isRunning, zombieIndex, bloodIndex } = useAppSelector((state) => state.game);

    useEffect(() => {
        let timeout: NodeJS.Timeout;
        if (isRunning) {
            timeout = setTimeout(() => {
                dispatch(registerMiss())
            }, 3000);
        }
        return () => clearTimeout(timeout);
    }, [isRunning, dispatch, zombieIndex]);

    const handleHit = () => {
        dispatch(registerHit());
        if (isRunning) {
            const shot = new Audio(require('../assets/sounds/shot.mp3'));
            shot.play().catch(e => console.log('Audio play failed:', e))
        }
        setTimeout(() => {
            dispatch(clearBlood());
        }, 500);
    };

    return (
        <div className="container">
            {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className="item">
                    {/* Кровь появляется в ячейке где был зомби */}
                    {bloodIndex === i && (
                        <img src={hitImg} alt="blood" className="img" />
                    )}

                    {/* Зомби отображается если нет крови в этой ячейке */}
                    {zombieIndex === i && bloodIndex !== i && (
                        <img src={zombieImg} alt="zombie" onClick={handleHit} className="img"
                        />
                    )}
                </div>
            ))}
        </div>
    );
};