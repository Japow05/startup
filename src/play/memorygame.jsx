import React from 'react';

import { Button } from 'react-bootstrap';
import { delay } from './delay';
import { GameEvent, GameNotifier } from './gameNotifier';
import './play.css';
import './timer.jsx';

export function MemoryGame(props) {
    const userName = props.userName;
    var currentButton = 1;
    const mistakesound = new Audio('./error.mp3')
    const correctsound = new Audio('./correct.mp3')
    const finishsound = new Audio('./finish.mp3')


    const [buttons, setbuttons] = React.useState([]);
    const [difficulty, setDifficulty] = React.useState(2);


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
        currentButton = 1;
        
        GameNotifier.broadcastEvent(userName, GameEvent.Start, {});
    };

    async function checkButton(buttonId) {
        if (currentButton == buttonId) {
            currentButton++;
            if (currentButton > buttons.length) {
                finishsound.play();
                GameNotifier.broadcastEvent(userName, GameEvent.End, {diff: String(difficulty) + 'x5'});
                setbuttons([]);
            }
            correctsound.pause();
            correctsound.currentTime = 0;
            correctsound.play();
        }
        else {
            currentButton = 1;
            mistakesound.pause();
            mistakesound.currentTime = 0;
            mistakesound.play();
        }
    };



    return (
        <div className='game'>
            <div className="container-fluid text-center">
                <span style={{paddingRight: "15px"}}>Time</span>
                <span style={{paddingRight: "15px"}}>00:00.00</span>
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