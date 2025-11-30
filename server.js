// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
const userRoutes = require('./routes/userRoutes'); // keep your user routes if present
const attendanceRoutes = require('./routes/attendanceRoutes');

app.use("/api/users", userRoutes);              // only if userRoutes exists
app.use('/api/attendance', attendanceRoutes);

// test route
app.get('/', (req, res) => res.send('Backend running'));

// DB connect
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mern-demo';
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB Error:', err));

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));