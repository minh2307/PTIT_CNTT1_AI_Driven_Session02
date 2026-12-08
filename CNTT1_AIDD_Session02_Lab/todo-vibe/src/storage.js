const fs = require('node:fs');
const path = require('node:path');

const DATA_PATH = path.join(__dirname, '..', 'todos.json');

function readState() {
  if (!fs.existsSync(DATA_PATH)) {
    return { nextId: 1, tasks: [] };
  }
  return JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
}

function writeState(state) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(state, null, 2) + '\n', 'utf8');
}

module.exports = { DATA_PATH, readState, writeState };
