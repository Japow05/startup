const { MongoClient } = require('mongodb');
const config = require('./dbConfig.json');

const url = `mongodb+srv://${config.userName}:${config.password}@${config.hostname}`;
const client = new MongoClient(url);
const db = client.db('memory');
const userCollection = db.collection('user');
const score2x5coll = db.collection('score2x5');
const score3x5coll = db.collection('score3x5');
const score4x5coll = db.collection('score4x5');
const score5x5coll = db.collection('score5x5');

(async function testConnection() {
  try {
    await db.command({ ping: 1 });
    console.log(`Connect to database`);
  } catch (ex) {
    console.log(`Unable to connect to database with ${url} because ${ex.message}`);
    process.exit(1);
  }
})();