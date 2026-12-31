
const express = require('express');
const cors = require('cors');
const path = require('path');

require('dotenv').config({
    path: path.join(__dirname, '.env')
});

const errorHandler = require('./middleware/errorHandler');

const membersRoutes = require('./routes/members');
const plansRoutes = require('./routes/plans,js');
const membershipRoutes = require('./routes/membership');
const paymentsRoutes = require('./routes/payments');

// Create the app FIRST
const app = express();
const db = require('./config/db');

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send("Welcome to Flex Fusion Gym!");
});

// Test database
app.get('/test-db', async (req, res, next) => {
    try {
        await db.query('SELECT NOW()');
        res.status(200).json({
            message: "Database connected successfully!"
        });
    } catch (err) {
        next(err);
    }
});
// TEMPORARY TEST
app.get('/test-members', (req, res) => {
    res.send("Members route test is working!");
});


// API routes
app.use('/api/members', membersRoutes);
app.use('/api/plans', plansRoutes);
app.use('/api/memberships', membershipRoutes);
app.use('/api/payments', paymentsRoutes);

// Error handler (keep this near the bottom)
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
