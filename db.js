// db.js — Simple user store for FinanceIQ
// Users are kept in memory and saved to users.json so they survive restarts.
// Passwords are never stored in plain text: they are hashed with bcrypt.

const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DB_FILE = path.join(__dirname, 'users.json');

// Load existing users (if the file exists)
let users = [];
try {
  if (fs.existsSync(DB_FILE)) {
    users = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  }
} catch (err) {
  console.error('Could not read users.json, starting with an empty user list:', err.message);
  users = [];
}

function save() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(users, null, 2));
  } catch (err) {
    console.error('Could not save users.json:', err.message);
  }
}

// Create a new user. Returns { user } on success or { error } on failure.
async function createUser(email, password) {
  const normalized = String(email).trim().toLowerCase();

  if (users.some(u => u.email === normalized)) {
    return { error: 'An account with this email already exists' };
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: Date.now().toString(36), email: normalized, passwordHash };
  users.push(user);
  save();

  return { user: { id: user.id, email: user.email } };
}

// Check email + password. Returns { user } on success or { error } on failure.
async function findUser(email, password) {
  const normalized = String(email).trim().toLowerCase();
  const user = users.find(u => u.email === normalized);

  if (!user) return { error: 'No account found with this email' };

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return { error: 'Incorrect password' };

  return { user: { id: user.id, email: user.email } };
}

module.exports = { createUser, findUser };
