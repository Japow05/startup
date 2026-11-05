import React from 'react';

import { Button } from 'react-bootstrap';
import { delay } from './delay';
import { GameEvent, GameNotifier } from './gameNotifier';
import './play.css';

export function MemoryGame(props) {
    const userName = props.userName;




    const [allowPlayer, setAllowPlayer] = React.useState(false);
    const [nextExpected, setNextExpected] = React.useState(1);
    const [difficulty, setDifficulty] = React.useState(1)


    const getDifficulty = (event) => {
        setDifficulty(event.target.value);
    };





    return (
        <div className='game'>
            <div className="container-fluid text-center">
                <span style={{paddingRight: "15px"}}>Time</span>
                <span style={{paddingRight: "15px"}}>00:00.00</span>
                <select name="Difficulties" style={{marginRight: "15px"}}>
                    <option value="2">2x5 Grid</option>
                    <option value="3">3x5 Grid</option>
                    <option value="4">4x5 Grid</option>
                    <option value="5">5x5 Grid</option>
                </select>
                <Button variant='primary' onClick = {() => reset()} >
                    New Game
                </Button>
            </div>
        </div>
    )
}