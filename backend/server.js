const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

const users = [];

// Signup
app.post('/api/auth/signup', (req, res) => {
  const { fullname, username, email, phoneNumber, password, location, birthDate } = req.body;
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: 'User already exists' });
  }
  const newUser = { id: users.length + 1, fullname, username, email, phoneNumber, password, location, birthDate };
  users.push(newUser);
  const token = Buffer.from(JSON.stringify({ id: newUser.id, email })).toString('base64');
  res.json({ token, user: { ...newUser, password: undefined } });
});

// Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const token = Buffer.from(JSON.stringify({ id: user.id, email })).toString('base64');
  res.json({ token, user: { ...user, password: undefined } });
});

// Get current user
app.get('/api/auth/me', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token' });
  try {
    const decoded = JSON.parse(Buffer.from(token, 'base64').toString());
    const user = users.find(u => u.id === decoded.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ ...user, password: undefined });
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
});

app.listen(PORT, () => console.log(`✅ Backend running on http://localhost:${PORT}`));