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
    console.log(`Connected to database`);
  } catch (ex) {
    console.log(`Unable to connect to database with ${url} because ${ex.message}`);
    process.exit(1);
  }
})();

function getUser(email) {
  return userCollection.findOne({ email: email });
}

function getUserByToken(token) {
  return userCollection.findOne({ token: token });
}

async function addUser(user) {
  await userCollection.insertOne(user);
}

async function updateUser(user) {
  await userCollection.updateOne({ email: user.email }, { $set: user });
}

async function updateUserRemoveAuth(user) {
  await userCollection.updateOne({ email: user.email }, { $unset: { token: 1 } });
}

async function addScore(score, diff) {
    const difficulty = [score2x5coll, score3x5coll, score4x5coll,score5x5coll];
    return difficulty[diff].insertOne(score);
}

function getHighScores(index) {
    const difficulty = [score2x5coll, score3x5coll, score4x5coll,score5x5coll];

  const query = { score: { $gt: 0, $lt: 10000000 } };
  const options = {
    sort: { score: 1 },
    limit: 5,
  };
  const cursor = difficulty[index].find(query, options);
  return cursor.toArray();
}

module.exports = {
  getUser,
  getUserByToken,
  addUser,
  updateUser,
  updateUserRemoveAuth,
  addScore,
  getHighScores,
};