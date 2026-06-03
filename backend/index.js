const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const host = process.env.MONGO_HOST;
const port = process.env.MONGO_PORT;
const dbname = process.env.MONGO_DBNAME;
const username = process.env.MONGO_USERNAME;
const password = process.env.MONGO_PASSWORD;

const mongoUrl = 'mongodb://' + username + ':' + password + '@' + host + ':' + port + '/' + dbname + '?authSource=admin';

mongoose.connect(mongoUrl);

app.get('/', (req, res) => {
  res.json({
    message: 'Backend is running!',
    database: dbname,
    host: host
  });
});

app.listen(3000, () => {
  console.log('Backend running on port 3000');
});
