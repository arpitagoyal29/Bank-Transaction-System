const express = require('express');

const cookieParser = require('cookie-parser');
const app = express();

app.use(express.json());
app.use(cookieParser());

/**
 *  - Routes
 */
const authRouter = require('./routes/auth.routes');
const accountRouter = require('./routes/account.routes');

/**
 * - Use Routes
 */
app.use('/api/auth',authRouter); // jo bhi route yeah end point ->api/auth hiht krega -> uski saari api -> authRouter hit hogi
app.use('/api/accounts',accountRouter);

module.exports = app;