const cookieParser = require('cookie-parser');
const bcrypt = require('bcryptjs');
const express = require('express');
const uuid = require('uuid');
const app = express();
const DB = require('./database.js');
const { peerProxy } = require('./peerProxy.js');

const authCookieName = 'token';



const port = process.argv.length > 2 ? process.argv[2] : 4000;

app.use(express.json());
app.use(cookieParser());
app.use(express.static('public'));

var apiRouter = express.Router();
app.use(`/api`, apiRouter);

apiRouter.post('/auth/create', async (req, res) => {
  if (await findUser('email', req.body.email)) {
    res.status(409).send({ msg: 'Existing user' });
  } else {
    const user = await createUser(req.body.email, req.body.password);

    setAuthCookie(res, user.token);
    res.send({ email: user.email });
  }
});

apiRouter.post('/auth/login', async (req, res) => {
  const user = await findUser('email', req.body.email);
  if (user) {
    if (await bcrypt.compare(req.body.password, user.password)) {
      user.token = uuid.v4();
      await DB.updateUser(user);
      setAuthCookie(res, user.token);
      res.send({ email: user.email });
      return;
    }
  }
  res.status(401).send({ msg: 'Unauthorized' });
});

apiRouter.delete('/auth/logout', async (req, res) => {
  const user = await findUser('token', req.cookies[authCookieName]);
  if (user) {
    await DB.updateUserRemoveAuth(user);
  }
  res.clearCookie(authCookieName);
  res.status(204).end();
});

const verifyAuth = async (req, res, next) => {
  const user = await findUser('token', req.cookies[authCookieName]);
  if (user) {
    next();
  } else {
    res.status(401).send({ msg: 'Unauthorized' });
  }
};

app.use(function (err, req, res, next) {
  res.status(500).send({ type: err.name, message: err.message });
});

app.use((_req, res) => {
  res.sendFile('index.html', { root: 'public' });
});

async function createUser(email, password) {
  const passwordHash = await bcrypt.hash(password, 10);

  const user = {
    email: email,
    password: passwordHash,
    token: uuid.v4(),
  };
  await DB.addUser(user);

  return user;
}

async function findUser(field, value) {
  if (!value) return null;

  if (field == 'token') {
    return DB.getUserByToken(value);
  }
  return DB.getUser(value);
}

function setAuthCookie(res, authToken) {
  res.cookie(authCookieName, authToken, {
    maxAge: 1000 * 60 * 60 * 24 * 365,
    secure: true,
    httpOnly: true,
    sameSite: 'strict',
  });
}

async function updateScores(newScore) { // I know theres an easier way to do this but I don't quite know how to pass a string as an array name
    let index = (newScore.diff - 2)

    await DB.addScore(newScore, index);
    return DB.getHighScores(index);
}

apiRouter.get('/score2x5', verifyAuth, async (req, res) => {
  try {
    const score2x5 = await DB.getHighScores(0);
    res.send(score2x5);
  } catch (err) {
    console.error('GET /score2x5 failed:', err);
    next(err);
  }
});

apiRouter.get('/score3x5', verifyAuth, async (req, res) => {
  const score3x5 = await DB.getHighScores(1);
  res.send(score3x5);
});

apiRouter.get('/score4x5', verifyAuth, async (req, res) => {
  const score4x5 = await DB.getHighScores(2);
  res.send(score4x5);
});

apiRouter.get('/score5x5', verifyAuth, async (req, res) => {
  const score5x5 = await DB.getHighScores(3); 
  res.send(score5x5);
});

apiRouter.post('/score2x5', verifyAuth, async (req, res) => {
  const score2x5 = await updateScores(req.body);
  res.send(score2x5);
});

apiRouter.post('/score3x5', verifyAuth, async (req, res) => {
  const score3x5 = updateScores(req.body);
  res.send(score3x5);
});

apiRouter.post('/score4x5', verifyAuth, async (req, res) => {
  const score4x5 = updateScores(req.body);
  res.send(score4x5);
});

apiRouter.post('/score5x5', verifyAuth, async (req, res) => {
  const score5x5 = updateScores(req.body);
  res.send(score5x5);
});

const httpService = app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

peerProxy(httpService);
