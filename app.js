
const express = require('express')
const router = require('./routes/router')
const { dbConnection } = require('./config/dbConnect');
const { User } = require('./model/userModel');

const app = express()

dbConnection();
app.use('/', router);

User.sync();

app.listen(3000, () => {
  console.log("server is listening at 300 port")
})