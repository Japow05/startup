const GameEvent = {
    System: 'system',
    End: 'gameEnd',
    Start: 'gameStart',
};

class EventMessage {
    constructor(from, type, value) {
        this.from = from;
        this.type = type;
        this.value = value;
    }
}

class GameEventNotifier {
    events = [];
    handlers = [];

    constructor() {
        setInterval(() => {
            const minTime = string(Math.floor(Math.random()*60));
            const secTime = string(Math.floor(Math.random()*60));
            const msTime = string(Math.floor(Math.random()*100));
            const difficulty = string(Math.floor(Math.random()*4)+1);
            const fullDiff = difficulty + 'x5';
            const time = minTime + ':' + secTime + '.' + msTime; 
            const date = new Date().toLocaleDateString();
            const userName = 'pleasework';
            this.broadcastEvent(userName, GameEvent.End, { name: userName, time: time, date: date, diff: fullDiff})
        }, 5000);
    }

    broadcastEvent(from, type, value) {
        const event = new EventMessage(from, type, value);
        this.receiveEvent(event);
    }

    addHandler(handler) {
        this.handlers.push(handler);
    }

    removeHandler(handler) {
        this.handlers.filter((h) => h !== handler);
    }

    receiveEvent(event) {
        this.events.push(event);

        this.handlers.forEach((handler) => {
            handler(event);
        });
    }
}

const GameNotifier = new GameEventNotifier();
export { GameEvent, GameNotifier};