const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const session = require('express-session');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(session({
  secret: 'your_session_secret_key',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 }
}));
app.use(passport.initialize());
app.use(passport.session());

const users = [];

passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser((id, done) => {
  const user = users.find(u => u.id === id);
  done(null, user);
});

// Google Strategy
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "http://localhost:5000/api/auth/google/callback"
  },
  (accessToken, refreshToken, profile, done) => {
    let user = users.find(u => u.email === profile.emails[0].value);
    if (!user) {
      user = {
        id: users.length + 1,
        fullname: profile.displayName,
        username: profile.displayName.toLowerCase().replace(/\s/g, '') + Date.now(),
        email: profile.emails[0].value,
        provider: 'google',
        avatar: profile.photos[0]?.value
      };
      users.push(user);
    }
    return done(null, user);
  }
));

// GitHub Strategy
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: "http://localhost:5000/api/auth/github/callback"
  },
  (accessToken, refreshToken, profile, done) => {
    const email = profile.emails?.[0]?.value || `${profile.username}@github.com`;
    let user = users.find(u => u.email === email);
    if (!user) {
      user = {
        id: users.length + 1,
        fullname: profile.displayName || profile.username,
        username: profile.username,
        email: email,
        provider: 'github',
        avatar: profile.photos[0]?.value
      };
      users.push(user);
    }
    return done(null, user);
  }
));

// Regular endpoints
app.post('/api/auth/signup', (req, res) => {
  const { fullname, username, email, password, location, birthDate } = req.body;
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: 'User already exists' });
  }
  const newUser = { id: users.length + 1, fullname, username, email, password, location, birthDate, provider: 'local' };
  users.push(newUser);
  const token = Buffer.from(JSON.stringify({ id: newUser.id, email })).toString('base64');
  res.status(201).json({ message: 'User created successfully', token, user: { ...newUser, password: undefined } });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const token = Buffer.from(JSON.stringify({ id: user.id, email })).toString('base64');
  res.json({ message: 'Login successful', token, user: { ...user, password: undefined } });
});

app.get('/api/auth/me', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  try {
    const decoded = JSON.parse(Buffer.from(token, 'base64').toString());
    const user = users.find(u => u.id === decoded.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ ...user, password: undefined });
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
});

// Social auth routes
app.get('/api/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
app.get('/api/auth/google/callback', passport.authenticate('google', { failureRedirect: 'http://localhost:5173/login' }), (req, res) => {
  const token = Buffer.from(JSON.stringify({ id: req.user.id, email: req.user.email })).toString('base64');
  res.redirect(`http://localhost:5173/auth/callback?token=${token}&user=${encodeURIComponent(JSON.stringify(req.user))}`);
});

app.get('/api/auth/github', passport.authenticate('github', { scope: ['user:email'] }));
app.get('/api/auth/github/callback', passport.authenticate('github', { failureRedirect: 'http://localhost:5173/login' }), (req, res) => {
  const token = Buffer.from(JSON.stringify({ id: req.user.id, email: req.user.email })).toString('base64');
  res.redirect(`http://localhost:5173/auth/callback?token=${token}&user=${encodeURIComponent(JSON.stringify(req.user))}`);
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));