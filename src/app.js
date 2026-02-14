const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/students', require('./routes/students.routes'));
app.use('/api/payments', require('./routes/payments.routes'));
app.use('/api/categories', require('./routes/categories.routes'));
app.use('/api/users', require('./routes/users.routes'));

module.exports = app;
