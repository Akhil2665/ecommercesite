// models/userModel.js
const { readData, writeData } = require("../db/db");
const bcrypt = require("bcrypt");
const { v4: uuidv4 } = require("uuid");

const SALT_ROUNDS = 10;

function findUserByEmail(email) {
  const db = readData();
  return db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

function findUserById(id) {
  const db = readData();
  return db.users.find((u) => u.id === id);
}

async function createUser({ name, email, password }) {
  const db = readData();
  if (db.users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error("Email already exists");
  }
  const hash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = {
    id: uuidv4(),
    name,
    email: email.toLowerCase(),
    passwordHash: hash,
    createdAt: new Date().toISOString(),
  };
  db.users.push(user);
  writeData(db);
  return { ...user, passwordHash: undefined };
}

async function validateUser(email, password) {
  const user = findUserByEmail(email);
  if (!user) return null;
  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) return null;
  return { ...user, passwordHash: undefined };
}

module.exports = {
  findUserByEmail,
  findUserById,
  createUser,
  validateUser,
};
