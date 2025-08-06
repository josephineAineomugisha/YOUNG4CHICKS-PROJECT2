// server.js

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const session = require('express-session');
const passport = require('passport');
const moment = require('moment');
require('dotenv').config();

// Models
const User = require('./models/User');

// Routes
const indexRoutes = require('./routes/index')
const authRoutes = require('./routes/auth')
const YoungFarmerRoutes = require('./routes/Young-farmer')
const ManagerRoutes = require('./routes/Manager')
const SalesRepRoutes = require('./routes/SalesRep')
const userRoutes = require('./routes/userList');


const app = express();
const PORT = process.env.PORT || 3000;

//  MongoDB Connection 
mongoose.connect(process.env.DATABASE, {
  useNewUrlParser: true,
 
});
mongoose.connection
  .once("open", () => console.log(" MongoDB connected"))
  .on("error", (err) => console.error(` MongoDB error: ${err.message}`));

// View Engine Setup 
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
app.locals.moment = moment;

// Middleware 
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: 'your-secret-key',
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

//  Passport Config 
passport.use(User.createStrategy());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// Routes

app.use('/', indexRoutes);
app.use('/', authRoutes);
app.use('/', YoungFarmerRoutes );
app.use('/',ManagerRoutes );
app.use('/',SalesRepRoutes );
app.use('/', userRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).send('404: Page Not Found');
});

//Start Server 
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
