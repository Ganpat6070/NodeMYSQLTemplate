require('dotenv').config();
const express = require('express');
const routes = require('./routes/main.routes.js');
const { generateToken } = require('./utils/jwt.utils.js');
const app = express();
require('./config/db.js')
const PORT = 8000;
const bcrypt = require('bcrypt')

app.use(express.json());
app.use(express.urlencoded({ extended: true }))

app.use('/api', routes)

app.listen(PORT, () => {
    console.log('Sever running on port', PORT);
})