import {createSlice} from "@reduxjs/toolkit";
import {getRandomIndex} from "../common/getRandomIndex";


const initialState = {
    isRunning: false,
    hitCount: 0,
    missCount: 0,
    zombieIndex: -1,
    soundEnabled: true,
    wasHit: false,
    bloodIndex: -1,
    zombieTimerId: null as NodeJS.Timeout | null
};

const gameSlice = createSlice({
    name: 'game',
    initialState,
    reducers: {
        startGame(state) {
            state.isRunning = true
            state.hitCount = 0
            state.missCount = 0
            state.bloodIndex = -1
            if (state.zombieTimerId) {
                clearTimeout(state.zombieTimerId);
                state.zombieTimerId = null;
            }
            state.zombieIndex = getRandomIndex(0, 19)
        },
        stopGame(state) {
            state.isRunning = false
            state.zombieIndex = -1
            state.bloodIndex = -1
            state.hitCount = 0
            state.missCount = 0
            if (state.zombieTimerId) {
                clearTimeout(state.zombieTimerId)
                state.zombieTimerId = null
            }
        },
        registerHit(state) {
            if (!state.isRunning || state.zombieIndex === -1) return
            state.hitCount++
            state.wasHit = true
            state.bloodIndex = state.zombieIndex // items[randomIndex].append(hitImg)

            if (state.zombieTimerId) {
                clearTimeout(state.zombieTimerId)
                state.zombieTimerId = null
            }
            let newIndex;
            do {
                newIndex = getRandomIndex(0, 19);
            } while (newIndex === state.zombieIndex);

            state.zombieIndex = newIndex;
            state.wasHit = false;
        },
        registerMiss(state) {
            if (!state.wasHit) {
                state.missCount++
                state.zombieIndex = getRandomIndex(0, 19);

            }
        },
        clearBlood(state) {
            state.bloodIndex = -1
        },
        toggleSound(state) {
            state.soundEnabled = !state.soundEnabled
        },
    },
});

export const {startGame, stopGame, registerHit, registerMiss, toggleSound, clearBlood} = gameSlice.actions;
export const gameReducer = gameSlice.reducer;