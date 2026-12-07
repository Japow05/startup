import React, { useEffect, useRef } from 'react';

import { Button } from 'react-bootstrap';
import { delay } from './delay';
import { GameEvent, GameNotifier } from './gameNotifier';
import './play.css';

export function MemoryGame(props) { //Gonna be completely honest, this code is going to look scuffed as all hell, but by the end of it it WILL work
    const userName = props.userName;

    const currentButton = useRef(1);
    const currDiff = useRef(0);

    const mistakesound = useRef(new Audio('./error.mp3'));
    const correctsound = useRef(new Audio('./correct.mp3'));
    const finishsound = useRef(new Audio('./finish.mp3'));
    
    const [isRunning, setIsRunning] = React.useState(false);
    const [resetCount, setResetCount] = React.useState(0);

    const [buttons, setbuttons] = React.useState([]);
    const [difficulty, setDifficulty] = React.useState(2);

    const startTime = useRef(0);
    const endTime = useRef(0);
    const elapsedTime = useRef(0);



    function startTimer() {
        setResetCount((prev) => (prev + 1));
        setIsRunning(true);
        startTime.current = performance.now();
    }


    function pauseTimer() {
        setIsRunning(false);
        endTime.current = performance.now();
    }

    function getElapsedTime() {
        return (endTime.current - startTime.current)
    }



    const getDifficulty = (event) => {
        setDifficulty(event.target.value);
    };

    async function playgame() {
        const buttonArraySize = (5*difficulty); 
        const buttonArray = Array.from({ length: buttonArraySize}, (_, i) => (i+1));
        for (let i = buttonArray.length - 1; i > 0; i--){
            const j = Math.floor(Math.random()*(i+1));
            [buttonArray[i], buttonArray[j]] = [buttonArray[j], buttonArray[i]];
        }
        setbuttons(buttonArray);
        currentButton.current = 1;
        currDiff.current = difficulty
        startTimer();
        GameNotifier.broadcastEvent(userName, GameEvent.Start, {});
    };

    async function checkButton(buttonId) {
        if (currentButton.current == buttonId) {
            currentButton.current += 1;
            if (currentButton.current > buttons.length) {
                pauseTimer();
                elapsedTime.current = getElapsedTime();
                finishsound.current.play();
                GameNotifier.broadcastEvent(userName, GameEvent.End, {name: userName, time:gameTime(elapsedTime.current), diff: String(currDiff.current) + 'x5'});
                setbuttons([]);
                savescore(elapsedTime.current);
                return;
            }
            correctsound.current.pause();
            correctsound.current.currentTime = 0;
            correctsound.current.play();
        }
        else {
            currentButton.current = 1;
            mistakesound.current.pause();
            mistakesound.current.currentTime = 0;
            mistakesound.current.play();
        }
    };

    async function savescore(time) {
        const date = new Date().toLocaleDateString();
        const newScore = { name: userName, score: time, time: gameTime(time), date: date, diff: currDiff.current};

        await fetch('/api/score' + String(newScore.diff) + 'x5', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(newScore),
        });
    }

    /* function updateScoresLocal(newScore) {
        let scores = [];
        const scoresText = localStorage.getItem('score' + String(newScore.diff) + 'x5');
        if (scoresText) {
            scores = JSON.parse(scoresText);
        }

        let found = false;
        for (const [i, prevTime] of scores.entries()) {
            if (newScore.score < prevTime.score) {
                scores.splice(i, 0, newScore);
                found = true;
                break;
            }
        }

        if (!found) {
            scores.push(newScore);
        }

        if (scores.length > 5) {
            scores.length = 5;
        }

        localStorage.setItem('score' + String(newScore.diff) + 'x5', JSON.stringify(scores));
    } */



    return (
        <div className='game'>
            <div className="container-fluid text-center">
                <span style={{paddingRight: "15px"}}>Time</span>
                <GameTimer isRunning={isRunning} resetTrigger={resetCount} />
                <select name="Difficulties" style={{marginRight: "15px"}} value={difficulty} onChange={getDifficulty}>
                    <option value="2">2x5 Grid</option>
                    <option value="3">3x5 Grid</option>
                    <option value="4">4x5 Grid</option>
                    <option value="5">5x5 Grid</option>
                </select>
                <Button variant='primary' onClick = {() => playgame()} >
                    New Game
                </Button>
                <div style={{display: 'grid', gridTemplateColumns:'repeat(5, 1fr)', gap:'8px', maxWidth:'500px', maxHeight:'500px'}}>
                {buttons.map((btn) => <button style={{width:'75px', height:'75px'}} key={buttons.index} onClick={() => checkButton(btn)}>{btn}</button>)}
                </div>
            </div>
        </div>
    )
}

    function gameTime(ms) {
        const TotalSeconds = Math.floor(ms / 1000);
        const minutes = String(Math.floor(TotalSeconds / 60)).padStart(2, "0");
        const seconds = String((TotalSeconds % 60)).padStart(2, "0");
        const milli = String(Math.floor ((ms % 1000) / 10)).padStart(2, "0");
        return `${minutes}:${seconds}.${milli}`; // Thanks for not being single quotation marks :(
    }

    function GameTimer({ isRunning, resetTrigger })    {
        const [elapsedMs, setElapsedMs] = React.useState(0);
        const startTime = useRef(0);

        useEffect(() => {
            setElapsedMs(0);
            startTime.current = performance.now();
        }, [resetTrigger]);


        useEffect(() => {
            if (!isRunning) {
                return;
            }
            const intervalId = setInterval (() => {
                setElapsedMs(performance.now() - startTime.current);
            }, 50);

            return () => clearInterval(intervalId);
        }, [isRunning]);



        return (
            <span style={{paddingRight: "15px"}}>{gameTime(elapsedMs)}</span>
        )
    }



    

   

