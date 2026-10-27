import React from 'react';

export function Scores() {
    const [scores, setScores] = React.useState([]);

    React.useEffect(() => {
        const scoresText = localStorage.getItem('scores');
        if (scoresText) {
            setScores(JSON.parse(scoresText));
        }
    }, []); 

    const score2x5 = [];
    const score3x5 = [];
    const score4x5 = [];
    const score5x5 = [];

    if (scores.length) {
        for (const [i, score] of scores.entries()) {
            score2x5.push(
                <tr key={i}>
                    <td>{i}</td>
                    <td>{score.name.split('@')[0]}</td>
                    <td>{score.time}</td>
                    <td>{score.date}</td>
                </tr>
            );
        }
    }
    else {
        score2x5.push(
            <tr key='0'>
                <td colSpan='4'>No times for this difficulty. Try adding your own!</td>
            </tr>
        );
    }

    if (scores.length) {
        for (const [i, score] of scores.entries()) {
            score3x5.push(
                <tr key={i}>
                    <td>{i}</td>
                    <td>{score.name.split('@')[0]}</td>
                    <td>{score.time}</td>
                    <td>{score.date}</td>
                </tr>
            );
        }
    }
    else {
        score3x5.push(
            <tr key='0'>
                <td colSpan='4'>No times for this difficulty. Try adding your own!</td>
            </tr>
        );
    }

if (scores.length) {
        for (const [i, score] of scores.entries()) {
            score4x5.push(
                <tr key={i}>
                    <td>{i}</td>
                    <td>{score.name.split('@')[0]}</td>
                    <td>{score.time}</td>
                    <td>{score.date}</td>
                </tr>
            );
        }
    }
    else {
        score4x5.push(
            <tr key='0'>
                <td colSpan='4'>No times for this difficulty. Try adding your own!</td>
            </tr>
        );
    }

    if (scores.length) {
        for (const [i, score] of scores.entries()) {
            score5x5.push(
                <tr key={i}>
                    <td>{i}</td>
                    <td>{score.name.split('@')[0]}</td>
                    <td>{score.time}</td>
                    <td>{score.date}</td>
                </tr>
            );
        }
    }
    else {
        score5x5.push(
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
                <tbody id='scores'>{score2x5}</tbody>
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
                <tbody id='scores'>{score3x5}</tbody>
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
                <tbody id='scores'>{score4x5}</tbody>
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
                <tbody id='scores'>{score5x5}</tbody>
            </table>
        </main>
    );
}