const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');
const cors = require('cors');
const errorHandler = require('./middlewares/errorHandler');
const AppError = require('./utils/AppError');

// Import Routes
const userRoutes = require('./modules/user/routes/user.routes');
const meetingRoutes = require('./modules/meeting/routes/meeting.routes');

const app = express();

// Security Middleware
app.use(helmet());
app.use(cors());

// Logging
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Body Parsing
app.use(express.json());

// Routes
app.use('/users', userRoutes);
app.use('/meetings', meetingRoutes);

// Root Route
app.get('/', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Calendar Booking System API is running!'
    });
});


// 404 Handler
app.use((req, res, next) => {
    next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// Global Error Handler
app.use(errorHandler);

module.exports = app;
