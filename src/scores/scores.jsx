import React from 'react';

export function Scores() {
    const [score2x5, setScore2x5] = React.useState([]);
    const [score3x5, setScore3x5] = React.useState([]);
    const [score4x5, setScore4x5] = React.useState([]);
    const [score5x5, setScore5x5] = React.useState([]);

    React.useEffect(() => {
        fetch('/api/score2x5')
            .then((response) => response.json())
            .then((scores) => {
                setScore2x5(scores);
            });
    }, []); 

    React.useEffect(() => {
        fetch('/api/score3x5')
            .then((response) => response.json())
            .then((scores) => {
                setScore3x5(scores);
            });
    }, []);
    
    React.useEffect(() => {
        fetch('/api/score4x5')
            .then((response) => response.json())
            .then((scores) => {
                setScore4x5(scores);
            });
    }, []);

    React.useEffect(() => {
        fetch('/api/score5x5')
            .then((response) => response.json())
            .then((scores) => {
                setScore5x5(scores);
            });
    }, []);

    const row2x5 = [];
    const row3x5 = [];
    const row4x5 = [];
    const row5x5 = [];

    if (score2x5.length) {
        for (const [i, score] of score2x5.entries()) {
            row2x5.push(
                <tr key={i}>
                    <td>{i+1}</td>
                    <td>{score.name.split('@')[0]}</td>
                    <td>{score.time}</td>
                    <td>{score.date}</td>
                </tr>
            );
        }
    }
    else {
        row2x5.push(
            <tr key='0'>
                <td colSpan='4'>No times for this difficulty. Try adding your own!</td>
            </tr>
        );
    }

    if (score3x5.length) {
        for (const [i, score] of score3x5.entries()) {
            row3x5.push(
                <tr key={i}>
                    <td>{i+1}</td>
                    <td>{score.name.split('@')[0]}</td>
                    <td>{score.time}</td>
                    <td>{score.date}</td>
                </tr>
            );
        }
    }
    else {
        row3x5.push(
            <tr key='0'>
                <td colSpan='4'>No times for this difficulty. Try adding your own!</td>
            </tr>
        );
    }

if (score4x5.length) {
        for (const [i, score] of score4x5.entries()) {
            row4x5.push(
                <tr key={i}>
                    <td>{i+1}</td>
                    <td>{score.name.split('@')[0]}</td>
                    <td>{score.time}</td>
                    <td>{score.date}</td>
                </tr>
            );
        }
    }
    else {
        row4x5.push(
            <tr key='0'>
                <td colSpan='4'>No times for this difficulty. Try adding your own!</td>
            </tr>
        );
    }

    if (score5x5.length) {
        for (const [i, score] of score5x5.entries()) {
            row5x5.push(
                <tr key={i}>
                    <td>{i+1}</td>
                    <td>{score.name.split('@')[0]}</td>
                    <td>{score.time}</td>
                    <td>{score.date}</td>
                </tr>
            );
        }
    }
    else {
        row5x5.push(
            <tr key='0'>
                <td colSpan='4'>No times for this difficulty. Try adding your own!</td>
            </tr>
        );
    }

    return (
        <main className='container-fluid bg-primary-subtle text-center text-primary-emphasis'>
            <div>2x5</div>
            <table className='table table-primary table-striped'>
                <thead className='table-dark'>
                <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Score</th>
                    <th>Date</th>
                </tr>
                </thead>
                <tbody id='scores'>{row2x5}</tbody>
            </table>
            <div>3x5</div>
            <table className='table table-primary table-striped'>
                <thead className='table-dark'>
                <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Score</th>
                    <th>Date</th>
                </tr>
                </thead>
                <tbody id='scores'>{row3x5}</tbody>
            </table>
            <div>4x5</div>
            <table className='table table-primary table-striped'>
                <thead className='table-dark'>
                <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Score</th>
                    <th>Date</th>
                </tr>
                </thead>
                <tbody id='scores'>{row4x5}</tbody>
            </table>
            <div>5x5</div>
            <table className='table table-primary table-striped'>
                <thead className='table-dark'>
                <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Score</th>
                    <th>Date</th>
                </tr>
                </thead>
                <tbody id='scores'>{row5x5}</tbody>
            </table>
        </main>
    );
}