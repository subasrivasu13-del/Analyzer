const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const cors = require('cors');
const cookieParser=require('cookie-parser');
const connectDB = require('./config/db');
const passport = require('passport');
const trackActivity = require('./middleware/trackActivity');
//connect to database
connectDB();

const app = express();
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())
app.use(passport.initialize());
app.use(trackActivity);
app.use('/auth', require('./routes/authRoutes'));
app.use('/analytics', require('./routes/analyticsRoutes'));
// Start the server
const PORT = process.env.PORT || 5000;
const server = app.listen  (PORT, () => {
  console.log(`Server running on port ${PORT}`);
})
// Handle server errors, such as port already in use
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Error: Port ${PORT} is already in use. Please terminate the process using it or choose a different port.`);
  } else {
    console.error('Server error:', err);
  }
});